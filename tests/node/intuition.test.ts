import test from 'node:test';
import assert from 'node:assert/strict';
import type { SelfContext } from '../../packages/core/src/domain.js';
import { Application } from '../../packages/sdk/src/application.js';
import { SqliteStore } from '../../packages/storage/src/sqlite.js';
import { MockReasoning, MockDecisions, MockEmbeddings } from '../../packages/providers/src/mock.js';
import type { ConstructedInput, JudgmentInput } from '../../packages/core/src/constructed-domain.js';
import { PartGenerationSchema } from '../../packages/core/src/constructed-domain.js';
import { api } from '../../packages/sdk/src/api.js';
import { simulationTests, startSimulationTest, listSimulationRuns } from '../../packages/sdk/src/simulation-tests.js';

// Explicit products test runtime plumbing only, not learned psychological appropriateness.
class IntuitionReasoning extends MockReasoning {
  inputs: ConstructedInput[] = [];
  remove = false;
  recordMemories = false;
  answers: Parameters<MockReasoning['answer']>[0][] = [];
  override async answer(context: Parameters<MockReasoning['answer']>[0]) {
    this.answers.push(context);
    return { response: 'I reconsidered the familiar response.', bid_disposition: 'withdraw' as const, new_bid: null };
  }
  withBid = false;
  override async constructed(input: ConstructedInput): Promise<unknown> {
    this.inputs.push(input);
    if (input.task === 'sleep_intuition') return { reason: 'Authored conditional reaction for plumbing verification.', reaction: this.remove ? null : {
      conditions: ['A colleague requests a station meeting'], exceptions: ['The trip is canceled'],
      thought: 'I want to clarify our travel plans.', interpretation: 'I tend to check uncertain plans.', affect: 'Interested',
      proposal: this.withBid ? { action: { kind: 'ask', text: 'What time should we meet?' }, argument: 'Clarify the plan.', identityFit: ['curiosity'], executionOrder: [] } : null } };
    const result = await super.constructed(input);
    if (input.task === 'part_cognition') {
      const product = PartGenerationSchema.parse(result);
      return { ...product, memoryReflection: this.recordMemories ? product.memoryReflection : null, memoryGist: this.recordMemories ? product.memoryGist : null, cognition: { ...product.cognition, prediction: null, proposal: null } };
    }
    return result;
  }
}
class IntuitionDecisions extends MockDecisions {
  inputs: JudgmentInput[] = [];
  applicability = 4;
  debate = false;
  override async choose(context: SelfContext) {
    if (this.debate && !context.deliberation.length) return { choice: 'DELIBERATE', explanation: 'Authored debate plumbing condition', identityConflict: '' };
    return super.choose(context);
  }
  override async judge(input: JudgmentInput) {
    this.inputs.push(input);
    if (input.task === 'disposition_activation' || input.task === 'memory_accessibility' || input.task === 'intuition_applicability')
      return input.candidates.map(candidate => ({ partId: candidate.id, score: input.task === 'intuition_applicability' ? this.applicability : 4 }));
    return super.judge(input);
  }
}
function setup() {
  const store = new SqliteStore(':memory:'); const reasoning = new IntuitionReasoning(); const decisions = new IntuitionDecisions();
  const app = new Application(store, { reasoning, decisions, embeddings: new MockEmbeddings() }); const agent = app.createAgent();
  const disposition = { id: 'travel', agentId: agent.id, version: 1, schemaVersion: 1 as const, name: 'Careful Shared Travel', concern: 'Clarify travel plans',
    scope: 'travel', cues: ['station meeting'], prerequisites: [], threshold: 2, memoryIds: [], sourcePredictionId: null, temporary: false, active: true };
  store.save('disposition', disposition, 0, { origin: 'researcher_edit', reason: 'Explicit plumbing starting conditions', sourceIds: [] });
  return { store, app, reasoning, decisions, agent };
}

test('sleep builds a versioned thought-only intuition; enabled first pass skips recall and generation', async () => {
  const { store, app, reasoning, decisions, agent } = setup();
  try {
    assert.equal(app.agentActivationSettings(agent.id).intuitionEnabled, false);
    const run = await app.consolidate(agent.id, undefined, undefined, { buildIntuitions: true });
    assert.equal(run.intuitionReviews?.[0]?.status, 'created');
    assert.ok(reasoning.inputs.some(input => input.task === 'part_cognition' && input.world?.thoughtHistory));
    const review = reasoning.inputs.find(input => input.task === 'sleep_intuition')!;
    assert.equal(review.world, undefined); assert.equal(review.identity, undefined); assert.ok(review.intuitionContext?.formation);
    const saved = store.get('disposition', 'travel'); assert.ok(saved.intuition); assert.equal(saved.intuition.reaction.proposal, null);
    await api(app, 'PATCH', `/api/agents/${agent.id}/activation-settings`, { intuitionEnabled: true, intuitionThreshold: 3.5 });
    assert.equal(app.agentActivationSettings(agent.id).intuitionThreshold, 3.5);
    reasoning.inputs.length = 0; decisions.inputs.length = 0;
    const result = await app.message(agent.id, 'A colleague requests a station meeting.', 'observer', 'travel');
    assert.equal(result.cycle.status, 'completed');
    assert.equal(reasoning.inputs.filter(input => input.task === 'part_cognition').length, 0);
    assert.equal(decisions.inputs.filter(input => input.task === 'memory_accessibility').length, 0);
    const thought = store.eventsByType(agent.id, ['part.thought'], [result.cycle.id])[0];
    assert.ok(thought?.type === 'part.thought' && thought.payload.intuition);
    assert.equal(store.eventsByType(agent.id, ['part.bid_created'], [result.cycle.id]).length, 0);
    assert.equal(store.eventsByType(agent.id, ['self.choice'], [result.cycle.id]).length, 0);
    // A later pass of this same observation must reconstruct even with a ready reaction.
    await app.runtime.resumeThinking(agent.id, 'travel');
    await app.waitForInference(agent.id);
    assert.ok(reasoning.inputs.some(input => input.task === 'part_cognition'));
    assert.ok(store.versions('disposition', saved.id).some(record => record.state.intuition?.runId === run.id));
  } finally { await app.close(); store.close(); }
});

test('disabled, unknown and stale intuitions fall back; sleep can update and remove', async () => {
  const { store, app, reasoning, decisions, agent } = setup();
  try {
    await app.consolidate(agent.id, undefined, undefined, { buildIntuitions: true });
    reasoning.inputs.length = 0;
    await app.message(agent.id, 'Station meeting', 'observer', 'disabled');
    assert.ok(reasoning.inputs.some(input => input.task === 'part_cognition'));
    app.updateAgentActivationSettings(agent.id, { intuitionEnabled: true, intuitionThreshold: 0 });
    decisions.applicability = 2; reasoning.inputs.length = 0;
    await app.message(agent.id, 'The trip is canceled.', 'observer', 'unknown');
    assert.ok(reasoning.inputs.some(input => input.task === 'part_cognition'));
    decisions.applicability = 4;
    const before = store.get('disposition', 'travel');
    store.save('disposition', { ...before, concern: 'Changed travel concern', version: before.version + 1 }, before.version,
      { origin: 'researcher_edit', reason: 'Change disposition meaning to test invalidation', sourceIds: [] });
    reasoning.inputs.length = 0;
    const result = await app.message(agent.id, 'Station meeting', 'observer', 'stale');
    assert.ok(reasoning.inputs.some(input => input.task === 'part_cognition'));
    assert.ok(store.eventsByType(agent.id, ['intuition.checked'], [result.cycle.id]).some(event => event.type === 'intuition.checked' && !event.payload.accepted && /changed/.test(event.payload.reason)));
    const updated = await app.consolidate(agent.id, undefined, undefined, { buildIntuitions: true });
    assert.equal(updated.intuitionReviews?.[0]?.status, 'updated');
    assert.ok(reasoning.inputs.findLast(input => input.task === 'sleep_intuition')?.intuitionContext?.feedback.length);
    reasoning.remove = true;
    const removed = await app.consolidate(agent.id, undefined, undefined, { buildIntuitions: true });
    assert.equal(removed.intuitionReviews?.[0]?.status, 'removed'); assert.equal(store.get('disposition', 'travel').intuition, undefined);
    assert.ok(store.versions('disposition', 'travel').some(record => record.state.intuition));
  } finally { await app.close(); store.close(); }
});

test('intuition experiment has ordinary pipeline controls and does not prescribe provider conclusions', () => {
  for (const id of ['intuition-enabled', 'intuition-control']) {
    const definition = simulationTests.find(test => test.id === id)!;
    assert.ok(definition.steps.some(step => step.sleepOptions?.buildIntuitions));
    assert.match(definition.limitations, /Mock providers establish plumbing only/);
  }
});


test('Self debate reconstructs an intuitive owner against its original snapshot before answering', async () => {
  const { store, app, reasoning, decisions, agent } = setup();
  try {
    reasoning.withBid = true;
    const sleep = await app.consolidate(agent.id, undefined, undefined, { buildIntuitions: true });
    assert.equal(sleep.intuitionReviews?.[0]?.status, 'created');
    app.updateAgentActivationSettings(agent.id, { intuitionEnabled: true });
    decisions.debate = true; reasoning.inputs.length = 0;
    const result = await app.message(agent.id, 'A colleague requests a station meeting.', 'observer', 'debate');
    assert.equal(result.cycle.status, 'completed');
    assert.ok(store.eventsByType(agent.id, ['part.thought'], [result.cycle.id]).some(event => event.type === 'part.thought' && event.payload.intuition));
    const reconstructed = reasoning.inputs.find(input => input.task === 'part_cognition');
    assert.ok(reconstructed?.question); assert.equal(reconstructed.world?.id, result.cycle.worldId);
    assert.equal(reconstructed.dispositions?.[0]?.id, 'travel'); assert.ok(reconstructed.memories);
    assert.ok(reasoning.answers.length); assert.equal(reasoning.answers[0]!.world.id, result.cycle.worldId);
    assert.equal(result.executions.length, 0, 'Withdrawn intuition cannot execute');
  } finally { await app.close(); store.close(); }
});


test('changed source memory invalidates intuition and remains inspectable in preserved sleep evidence', async () => {
  const { store, app, reasoning, agent } = setup();
  try {
    reasoning.recordMemories = true;
    await app.message(agent.id, 'A colleague requests a station meeting.', 'observer', 'source');
    const sleep = await app.consolidate(agent.id, undefined, undefined, { buildIntuitions: true });
    const intuition = store.get('disposition', 'travel').intuition!;
    assert.ok(intuition.sourceMemories.length);
    const source = store.get('memory', intuition.sourceMemories[0]!.id);
    store.save('memory', { ...source, content: 'I reconsidered the old travel advice.', version: source.version + 1 }, source.version,
      { origin: 'researcher_edit', reason: 'Explicit source-change plumbing condition', sourceIds: [] });
    app.updateAgentActivationSettings(agent.id, { intuitionEnabled: true }); reasoning.inputs.length = 0;
    const result = await app.message(agent.id, 'Station meeting', 'observer', 'changed-source');
    assert.ok(reasoning.inputs.some(input => input.task === 'part_cognition'));
    assert.ok(store.eventsByType(agent.id, ['intuition.checked'], [result.cycle.id]).some(event => event.type === 'intuition.checked' && !event.payload.accepted && event.payload.score === null));
    assert.equal(store.consolidations(agent.id).find(run => run.id === sleep.id)?.intuitionReviews?.[0]?.intuition?.runId, sleep.id);
    assert.ok(store.versions('memory', source.id).some(record => record.state.version === source.version));
  } finally { await app.close(); store.close(); }
});


test('paired intuition protocols run ordinary fixture cognition and preserve isolated run evidence', { timeout: 20000 }, async () => {
  const store = new SqliteStore(':memory:'); const app = new Application(store);
  try {
    const source = app.createAgent('Preserved source');
    const original = store.get('agent', source.id);
    for (const testId of ['intuition-control', 'intuition-enabled']) {
      const started = startSimulationTest(app, testId, 'fixture', source.id);
      let run = listSimulationRuns(app).find(run => run.id === started.id)!;
      for (let attempt = 0; attempt < 500 && run.status === 'running'; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 10));
        run = listSimulationRuns(app).find(run => run.id === started.id)!;
      }
      assert.equal(run.status, 'completed', run.error ?? testId);
      assert.equal(run.evidenceBasis, 'fixture'); assert.notEqual(run.agentId, source.id);
      assert.equal(run.stages.length, 7);
      assert.ok(store.eventsByType(run.agentId, ['construction.inference_started']).some(event => event.type === 'construction.inference_started' && event.payload.task === 'sleep_intuition'));
      assert.ok(store.consolidations(run.agentId).some(sleep => sleep.options?.buildIntuitions && sleep.intuitionReviews?.length));
    }
    assert.deepEqual(store.get('agent', source.id), original);
  } finally { await app.close(); store.close(); }
});
