import { ordinaryDisposition, ordinaryMemory, freeze, id, now, type Disposition, type WorldState } from './domain.js';
import type { Store } from './contracts.js';
import type { ConstructedCognition } from './constructed.js';
import type { ConsolidationRun } from './consolidation-domain.js';

/** Meaning only: interest decay, evidence attachment and intuition versioning do not invalidate a reaction. */
export function intuitionDefinition(disposition: Disposition): string {
  const ordinary = ordinaryDisposition(disposition);
  return JSON.stringify({ name: ordinary.name, concern: ordinary.concern, scope: ordinary.scope,
    cues: ordinary.cues, learnedConcern: ordinary.development?.learnedConcern, suppressedMemoryIds: disposition.suppressedMemoryIds });
}

/** Rehearsal uses expressed subjective products, never an objective archive replay. */
export async function reviewIntuitions(store: Store, constructed: ConstructedCognition, run: ConsolidationRun,
  cycleIds: string[], persist: () => void): Promise<void> {
  const events = store.eventsByType(run.agentId, ['construction.admission', 'part.thought', 'intuition.checked'], cycleIds);
  const active = new Set(events.flatMap(event => event.type === 'construction.admission'
    ? event.payload.scopes.filter(scope => scope.status !== 'below_threshold').map(scope => scope.dispositionId) : []));
  const candidates = store.list('disposition', run.agentId).filter(disposition => disposition.active && !disposition.deleted
    && !disposition.temporary && (active.has(disposition.id) || !disposition.intuition))
    .sort((a, b) => Number(active.has(b.id)) - Number(active.has(a.id)) || a.id.localeCompare(b.id));
  run.intuitionReviews = [];
  for (const disposition of candidates.slice(0, run.options?.maxIntuitionReviews ?? 12)) {
    const thoughts = events.flatMap(event => event.type === 'part.thought'
      && event.payload.partSnapshot.instance?.dispositionBindings?.some(binding => binding.dispositionId === disposition.id)
      ? [{ interpretation: event.payload.output.interpretation, thought: event.payload.output.thought }] : []).slice(-12);
    const world: WorldState = freeze({ id: id('intuition_rehearsal'), agentId: run.agentId, cycleId: run.id,
      sequence: 1, capturedAt: now(), facts: [], thoughtHistory: thoughts.map((thought, index) => ({ id: `${run.id}_${disposition.id}_${index}`,
        cycleId: run.id, partId: disposition.id, partName: disposition.name, thought: `Subjective sleep rehearsal: ${thought.interpretation} ${thought.thought}`,
        selectedBySelf: false, age: 0, retention: 1 })) });
    const assembled = await constructed.reconstruct(world, disposition, disposition.id, null,
      'Offline subjective rehearsal for learning a conditional intuition. This is not a present external event. Form this perspective normally from its disposition and recalled memories; no waking action or outcome is occurring.');
    const feedback = events.flatMap(event => event.type === 'intuition.checked' && event.payload.dispositionId === disposition.id
      ? [{ score: event.payload.score, reason: event.payload.reason }] : []).slice(-20);
    const result = await constructed.infer('sleep_intuition', { agentId: run.agentId, dispositions: [disposition],
      memories: assembled.selected.map(ordinaryMemory), intuitionContext: { formation: assembled.product.formation,
        previous: disposition.intuition ?? null, experiences: thoughts, feedback } });
    const previous = disposition.intuition;
    const reaction = result.reaction;
    const next = { ...disposition, version: disposition.version + 1 };
    if (reaction) next.intuition = { runId: run.id, builtAt: now(), definition: intuitionDefinition(disposition), reason: result.reason,
      sourceMemories: assembled.selected.map(memory => ({ id: memory.id, version: memory.version })),
      formation: assembled.product.formation, reaction };
    else delete next.intuition;
    const retained = reaction && previous && JSON.stringify(reaction) === JSON.stringify(previous.reaction)
      && previous.definition === next.intuition!.definition
      && JSON.stringify(previous.sourceMemories) === JSON.stringify(next.intuition!.sourceMemories)
      && JSON.stringify(previous.formation) === JSON.stringify(next.intuition!.formation);
    if (!retained && (reaction || previous)) store.save('disposition', next, disposition.version,
      { origin: 'consolidation', reason: result.reason, sourceIds: [run.id, ...assembled.selected.map(memory => memory.id)] });
    run.intuitionReviews.push({ dispositionId: disposition.id,
      status: retained ? 'retained' : reaction ? previous ? 'updated' : 'created' : previous ? 'removed' : 'skipped', reason: result.reason, intuition: retained ? previous : next.intuition ?? null });
    persist();
  }
  for (const disposition of candidates.slice(run.options?.maxIntuitionReviews ?? 12))
    run.intuitionReviews.push({ dispositionId: disposition.id, status: 'skipped', reason: 'Sleep intuition review budget exhausted' });
  persist();
}
