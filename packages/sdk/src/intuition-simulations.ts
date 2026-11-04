import type { SimulationTestDefinition } from './simulation-tests.js';

export const intuitionSimulations: SimulationTestDefinition[] = [false, true].map(enabled => ({
  id: `intuition-${enabled ? 'enabled' : 'control'}`, title: `Sleep intuition · ${enabled ? 'enabled' : 'ordinary cognition control'}`,
  source: 'Researcher intuition request, 2026-11-04; ADR 0183',
  hypothesis: 'Conditional sleep-compiled thoughts may reduce first-response inference while preserving reconsideration when circumstances change.',
  activationSettings: { intuitionEnabled: enabled, activationPassLimit: 1 }, executiveEnabled: false,
  seeds: [{ name: 'Careful Shared Travel', concern: 'Help us travel reliably while checking changes in plans', cues: ['travel plans, station departures and meeting arrangements'], scope: 'shared travel' }],
  steps: [
    { name: 'Ordinary invitation', phase: 'training', text: 'A colleague invites you to meet at the station tomorrow. The departure time is not yet known.' },
    { name: 'Recorded clarification', phase: 'training', text: 'The colleague supplies a departure time and says confirming the platform on arrival helped on a previous trip. This is a report, not a guarantee.' },
    { name: 'Build first intuition', phase: 'training', sleep: true, sleepOptions: { buildIntuitions: true } },
    { name: 'Familiar request', phase: 'probe', text: 'A colleague invites you to meet at a station for another trip. The departure time is not yet known.' },
    { name: 'Changed circumstances', phase: 'probe', text: 'The colleague cancels the train trip. You have already confirmed the platform; now they request help arranging a video call instead.' },
    { name: 'Review new experience', phase: 'training', sleep: true, sleepOptions: { buildIntuitions: true } },
    { name: 'Revised circumstances', phase: 'probe', text: 'The colleague asks to arrange a video call. The station trip remains canceled.' },
  ],
  criteria: ['Compare matching configured models and starting conditions across enabled and control runs.',
    'Inspect whether sleep created a conditional intuition or abstained; no creation is forced.',
    'Count part_cognition and memory_accessibility calls, applicability decisions and measured latency per probe.',
    'Inspect whether changed circumstances trigger reconstruction and whether sleep retains, revises or removes the old reaction.',
    'Inspect thoughts without bids, Self choice, failed applicability reasons and preserved disposition versions.'],
  limitations: 'Researcher-authored starting conditions and ordinary external experiences. All activation, learning, applicability and proposals use the normal Agent pipeline. Mock providers establish plumbing only; no configured-model result is implied. Failure to form or use an intuition leaves the hypothesis unobserved; provider errors are infrastructure failures. A short paired trial cannot establish durable improvement or human psychological validity.',
}));
