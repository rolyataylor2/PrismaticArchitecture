## Optional disposition intuition (ADR 0183)

[ADR 0183](decisions/0183-sleep-compiled-disposition-intuition.md) adds default-off first-activation reuse of sleep-compiled conditional thoughts and optional bids. Independent applicability checks fall back to ordinary reconstruction; Self inquiry reconstructs before answering. Sleep optionally builds/reviews from scope-owned subjective rehearsal and selected experience. Intuition is attributed learned content, never current evidence, automatic execution or prediction success.

## Memory-inferred Part beliefs (ADR 0179)

[ADR 0179](decisions/0179-memory-inferred-part-beliefs.md) reserves assembled Part beliefs for inferences from recalled memories when current direct evidence is missing. Observations remain perception/interpretation; contradictory direct evidence permits withdrawal and an empty belief list. With no recalled memory, formation and cognition must return no beliefs. Scope continuity, subjective interpretation and historical versions remain intact.

## Embodied intention boundary

Every embodied external behavior, including speech and waiting, uses the natural-intention body path. Chat output alone cannot establish a world utterance. See [ADR 0175](decisions/0175-embodied-external-behavior.md).

Host-bound embodied cognition receives no mechanical catalog, operational skill bindings or technical trace. It proposes natural intentions; Self selects; an external Executive translates under captured intent, constraints, order and budgets. This does not relax exact-tool authority for other Agents. See [ADR 0174](decisions/0174-embodied-intent-handoff.md).

## Interest-derived attention (ADR 0173)

[ADR 0173](decisions/0173-disposition-interest-thresholds.md) derives disposition activation thresholds from bounded long/short-term interests. Self selections reinforce; elapsed experience time decays. Self and environmental relevance scoring remain blind to these traces and policy. No additional scoring pass or Identity-affinity inference is added.

## Continuous cognition revision (ADR 0165)

[ADR 0165](decisions/0165-continuous-asynchronous-cognition.md) supersedes the online whole-batch completion barrier. Observation intake and bounded scoped reasoning overlap; validated scopes commit independently and Self decisions serialize per Agent. Each reasoning job retains its own immutable snapshot; jobs from different observations need not share a snapshot. Busy dispositions are excluded from activation by default; optional rescoring changes relevance telemetry without interrupting or duplicating thought. A one-pass activation allowance pauses the same runtime, rather than selecting a legacy synchronous mode. The [implementation audit](../development/CONTINUOUS_COGNITION_AUDIT.md) distinguishes verified behavior from remaining target work, including bid-pool applicability, commitment mediation and adaptive routing. Historical synchronous sequencing below is superseded where it conflicts with ADR 0165.

## Affect selection boundaries (ADR 0157)

Affect and bid selection are two modes of the same Self. The affect mode receives explicit proposals and mediated period feedback, never current affect levels, activation scores, raw WorldState, memories or private Part state. Voluntary focus does not overwrite experienced affect or establish facts. Outcome counts do not establish learning progress, disposition maturity or causal usefulness. See [ADR 0157](decisions/0157-two-pass-self-and-affect-exploration.md); runtime and researcher inspection are integrated, with sourced experiments and measurement limitations recorded in the implementation audit.

## Executive adapter boundary (ADR 0162)

The Executive Layer is an adapter that assembles Self-selected actions into immutable contracts for a task-focused external tool-use agent. It is not intended to be a feature-complete tool-use agent execution layer. Operational planning, tool orchestration and recovery belong to the external agent within the selected contract; the framework retains permission and budget enforcement, handoff lineage and factual feedback. Existing native execution support is a bounded integration and research path, not a commitment to build a complete execution agent. See [ADR 0162](decisions/0162-executive-action-handoff-adapter.md).

## Executive connection (ADR 0155)

Default Executive profiles enable Speaking and disable Tool execution. Saved choices remain authoritative; legacy serialized profiles retain their compatibility interpretation. The master switch still disables all execution; tools require their separate module permission. See [ADR 0169](decisions/0169-speech-only-executive-default.md) and [ADR 0167](decisions/0167-executive-module-permissions.md).

## Conditional procedural knowledge (ADR 0147)

Offline external procedural inference may propose conditional skills from bounded ended selected experience and independently verified operations without explicit teaching. Conditions/reasons and source methods remain versioned. Ordinary Part/Self must explicitly select a branch under current preferences and constraints; the host checks approved current parent/member versions and current permission. No first-branch default, global planner, psychological mutation, causal proof or transfer guarantee is introduced. See [ADR 0147](decisions/0147-conditional-procedure-consolidation.md).

## Checkpoint cognition and selected pause (ADR 0146)

Interested checkpoints may enter the ordinary pipeline against the identical immutable snapshot and issued activation assessment. No bids means no mandatory Self deliberation. World-blind Self receives only mediated previously selected goal/criterion/constraints and may exclusively choose CONTINUE_EXECUTION. Local pause requires a fresh selected execution-control contract, same-Agent/thread live ownership and a durable once-only host receipt. In-flight cancellation remains unverified; it never undoes effects or proves the original goal. Monitor-only cycles remain distinct from cognitive reviews.

## Soft activation associations (ADR 0139)

Disposition prerequisites no longer gate activation. Every live eligible scope receives a direct independent score; contributing/inhibiting keyword or disposition associations then inform one bounded second judgment using frozen direct scores and the identical WorldState. Final scores govern ordinary activation/admission. No recursive feedback, private-state sharing or automatic associative learning occurs. Legacy dependencies read as contributing associations; history stays preserved. See [ADR 0139](decisions/0139-soft-disposition-activation-associations.md). This supersedes prerequisite descriptions below.

## Prediction-led development (ADR 0138)

[ADR 0138](decisions/0138-prediction-led-relevance-scaffolds.md) replaces direct online durable formation with bounded cognition coverage, gap-origin hypotheses and versioned temporary prediction-bound dispositions. Ordinary Parts investigate through later-cycle activation/recall; factual outcome reflection and recorded usefulness feed conservative offline institutionalization. Self remains world-blind, snapshots immutable and execution external. The ADR defines the implementation target; see the prediction-scaffold audit for current completion evidence.

<!-- Current online flow: ADR 0133 -->

## Developmental continuity (ADR 0137)

For experiential disposition development, activation and action selection cannot rewrite retrieval structure. Online learning only attaches evidence or creates narrow provisional relevance hypotheses after committed experience. Structural reconciliation occurs offline, appends versions and lineage, and preserves memories. Prediction correctness does not establish retrieval usefulness. Learned cues require lived evidence; pretrained knowledge cannot fabricate biography. See [ADR 0137](decisions/0137-experiential-disposition-development.md).

## Experienced and prospective state (ADR 0136)

[ADR 0136](decisions/0136-experienced-and-prospective-worldstate.md) extends ADR 0133 with attributed prospective predictions and natural-language selected posture in the immutable experienced WorldState. Predictions can activate dispositions but never become external facts. Self receives mediated expressed worlds and stance history only; prediction evaluation uses factual-only context. Selected stance carryover and bounded internal return-to-stance navigation supersede the prior removal of affect momentum. No working-state inference, affect eligibility filter or global planner is restored.


[ADR 0133](decisions/0133-parallel-assembled-part-cognition.md) defines the current online pipeline: immutable WorldState → JEV disposition activation → parallel chronological memory retrieval and code-owned scope assembly → parallel ordered Part formation/reflection/gist/cognition → world-blind Identity-guided Self → external execution. A Part named `self` uses Identity only when no disposition activates. Primitives remain in the menu but do not participate. Steering and separate online encoding/working-state inference are removed; thought carryover and decay remain. Separate prediction outcome checks and offline consolidation are unchanged.

## Current refinement (ADRs 0129–0131)

## Current cycle (ADR 0132)

[ADR 0132](decisions/0132-direct-worldstate-disposition-activation.md) supersedes the online perception stage: immutable WorldState + thread steering → direct independent Jev disposition activation → disposition-specific subjective memory accessibility → ordered construction/evidence/cognition. No perception inference runs. Prior-cycle prerequisites gate eligibility; each disposition's current scope is judged from WorldState. Compatibility binding IDs denote scopes, not inferred individual entities. Self remains world-blind; Identity guides and execution stays external.


Production cognition uses prior-cycle disposition prerequisites, chronological recall and one ordered construction/evidence/cognition generation per disposition binding or bootstrap request. Disposition Parts participate directly without Part activation scoring. Self remains world-blind. Earlier separate-prediction descriptions apply to historical fixtures. See [ADR 0129](decisions/0129-progressive-disposition-cognition.md).

# Architectural Invariants

## Executive authority and learning (ADR 0140)

ADR 0144 extends the Executive target with correction-led conditional learning and lightweight checkpoint attention. Activation permits considering intervention; competence independently permits requesting guidance; only Self-selected corrections change ongoing intent. Hard authorization gates remain independent. Procedural knowledge must not freeze historical preferences. Read-only skill inspection may expose recorded bid/thought/activation lineage to researchers, never as direct Self/audit access. Exact procedure support remains a compatibility foundation rather than completion of this target.

The external Executive receives immutable Self-selected contracts. Framework permissions remain outside swappable runtimes. Operational retries, planning and procedural skills cannot change selected goals, grant capabilities or mutate psychology. Compact factual feedback enters later original-thread snapshots; the detailed ledger is an audit resource, not shared autobiographical memory. Validated, versioned procedures may be taught through ordinary cognition; Executive uncertainty never selects Parts or determines their psychological learning. See [ADR 0140](decisions/0140-bounded-teachable-executive.md).

No-submission guidance continuation requires a fresh Self-selected supplemental contract and once-only recorded request consumption. The original action/request stay immutable, and the original chain's guidance budget cannot increase. Public selected-intent request contexts are bounded original-thread observations, not private Part state, WorldState goals or factual completion evidence; Self remains world-blind. See [ADR 0142](decisions/0142-selected-guidance-continuations.md).

Explicit selected teaching checks actual recorded tool evidence after outcome persistence. Both captured/current learning modes constrain activation; a passed check may remain a supervised proposal. Teaching errors never erase real operational outcomes. Public procedure manifests expose declared competence and limitations without raw method payloads or private Part state. Known-method invocation preserves its selected action and captures a scoped immutable method/version under current grants and intersected budgets. One-time instruction bindings do not become reusable authority. See [ADR 0143](decisions/0143-selected-procedure-teaching-and-use.md).

## Current default revision (ADR 0126)

[ADR 0126](decisions/0126-constructed-perspectives-and-dispositions.md) supersedes older persistent-Part and private-only recall guidance for the default constructed architecture. Parts are temporary working perspectives reconstructed from subjective Agent autobiography; retired instances remain inspectable. Thread steering and gated entity-bound disposition graphs guide perception and recall. Self remains world-blind and Identity-guided; execution remains external. ADR 0128 removes the earlier online flow from application code. Historical regression fixtures and offline Part-development consolidation remain separate.

These are properties that should remain true regardless of implementation. A proposed implementation that violates one should be treated as an architectural change rather than a normal refactor.

## Cognitive identity

A Part is not an LLM request, provider, or tool-using autonomous agent. A complete Agent is not synonymous with a model session.

## Authority

Individual Parts do not directly perform externally consequential actions. The complete Agent retains one external locus of action authority. Activation does not automatically grant authority. A strong bid does not itself perform an action.

## Simulation and world state

Simulations create experiences; Agents create psychological meaning. Simulation code must not directly manipulate Part state, activation, cognitive bids, identity, or psychological memory. The same simulated event must be capable of producing different cognitive consequences in different agents.

Authoritative simulation reality is distinct from agent belief. An agent may believe something false, and the world may contain facts it does not know. Generated narration does not become authoritative merely because it was generated.

## Providers, routing, persistence, and history

Provider-specific details must not define cognitive identity. The same persistent Part should be capable of being evaluated using different models.

Routing chooses computational resources; it does not determine motivation, psychological interpretation, or external action.

Presets describe starting conditions; persistent state describes what an entity has become. Do not silently overwrite presets as an agent develops.

Dormancy and archival do not erase developmental provenance. Splitting and merging preserve ancestry. History is a domain concept and must not be reduced to source-code Git history.

## Inspection and modularity

Important cognitive decisions should eventually be observable through structured information. Critical architecture must not depend exclusively on unstructured logs or hidden prompt contents.

Simulation engines, provider layers, storage implementations, model providers, and Parts-management policies should remain replaceable. Avoid hidden dependencies that make replacement impossible.

## Identity authority

Self has final selection authority for the complete Agent while reading Identity as persistent self-definition. The Executive enacts Self's selected behavior. Parts may influence selection but do not automatically override it.

## Internal plurality

Parts are not required to be individually balanced, objective, socially appropriate, or globally optimal. Internal heterogeneity is intentional.

## Mission bias

A Part may be systematically biased toward its mission. This bias is part of its cognitive function rather than automatically an implementation defect.

## Cognitive diversity

Parts are not required to possess identical reasoning capability. Cognitive sophistication may vary between Parts and may develop over time.

## Perception

Self does not receive WorldState directly. Parts are the canonical psychological interpreters of WorldState; any additional cognitive access must remain explicitly mediated through Parts or another defined mediated interface.

## Subjective memory

There is no requirement for one canonical internal autobiographical transcript. Parts may maintain conflicting subjective memories. External factual records and subjective memory are different concepts.

## Objective experience is not ordinary memory

World/audit experience history must not become a perfect autobiographical memory available to ordinary cognition. Objective history is available for inspection, research, ancestry verification, and explicitly controlled developmental replay; ordinary Part recall does not automatically dereference it.

## Digest first

Parts should normally reason from their persistent subjective memories, beliefs, relationships, and other psychological products of experience. Ordinary consolidation primarily processes these digested traces rather than rereading the objective event archive.

## Rare reopening

An objective ancestor experience may be reopened only through an explicit developmental mechanism. Such replay is exceptional, selective, and traceable; selection criteria remain experimental.

## Subjective authority

Objective replay may provide evidence, but the current owning Part supplies psychological meaning. Objective records do not dictate a corrected interpretation or force memories to converge.

## Memory continuity

Significant reinterpretation should preserve developmental continuity where psychologically meaningful. Prior memory versions remain immutable, and a current version may relate its present view to an earlier one.

## Self memory boundary

Self may not inspect objective ancestor experiences to adjudicate disagreement between Parts. It may ask Parts to explain their perspectives through ordinary mediation.

## Memory privacy

Parts must not automatically gain transparent access to all other Part memories. ADR 0125 permits explicit references to Agent-owned subjective records; absent references preserve legacy originating-Part access. This does not share private beliefs or other Part state, and source WorldStates remain provenance rather than ordinary recall.

## Incremental development

Persistent Part state should not ordinarily be destructively rewritten as one atomic personality replacement. Development should preserve continuity and reconstructable change.

## Temporary specialization

Not every formed Part is expected to persist. Task-oriented Parts may naturally cease active participation after their mission resolves.

## Emotional completeness

The framework must not architecturally exclude particular human affective perspectives merely because they are uncomfortable or negatively valenced.

## Self mediation

During Self integration, the temporary whole-agent perspective may influence Part learning through inquiry, evidence, experimentation, and observed results. Identity remains the persistent self-definition. Neither automatically imposes belief revision.

## Identity self-definition

Identity represents a persistent self-definition and is not merely another outcome-optimizing Part.

## Proposal-space constraint

Self chooses from proposals made available through cognition using Identity. Self may request additional proposals but is not an unexplained source of perfect actions.

## Congruence

Behavior and Identity may conflict. The framework preserves self-incongruity as meaningful state rather than automatically forcing behavior or Identity into agreement.

## Identity development

Identity is persistent but not immutable. External systems must not directly rewrite it; changes arise through mediated cognitive development.

## Environmental shaping

Environmental feedback affects cognition through experience. The environment must not directly program internal personality state.

## Cycle consistency

All Parts evaluating one cognitive decision use the same immutable WorldState snapshot.

## Activation optimization

Approximate retrieval may narrow candidate Parts but does not determine psychological activation.

## Shared factual context

WorldState may be shared and cached across Parts. Under ADR 0093, attributed prior cognitive thought text is explicitly shared with decaying retention; its subjective content is not external truth. Part-private beliefs and other psychological state may not be shared. Subjective memories may be shared only through explicit ADR 0125 references. Full thread chat records are external context, not autobiographical memory.

## Cache boundary

Inference caching must never give a cognitive subsystem information it would not otherwise be permitted to access. In particular, Self must not gain WorldState through cache reuse.

## Cache transparency

A cached inference context must be cognitively equivalent to processing the same permitted context without caching. Caching changes cost and latency; it must not change psychology.

## Language-first Part state

Part development must preserve semantic beliefs, missions, memories, strategies, and interpretations. Structured values may support operations but must not become the sole representation of psychological change.

## Relational subjectivity

Part memories and beliefs may preserve incompatible positioned interpretations of experience. Objective WorldState and external records do not automatically rewrite subjective Part memory.

## Versioned development

Accepted persistent Part changes are incremental, identifiable, and historically reconstructable. Rollback, consolidation, splitting, merging, archival, and reactivation preserve relevant history and ancestry.

## Runtime neutrality

Persistence, indexing, scheduling, validation, patch application, and versioning must not invent psychological meaning. Semantic lifecycle decisions belong to cognitive inference.

## Model-role separation

Bounded decision models judge. Generative models reason. Runtime code orchestrates.

## Activation independence

Candidate Parts are evaluated against shared WorldState context, while each receives its own independent graded activation Score. Parts do not compete for a single activation slot, and activation values are not normalized across candidates.

## Bounded Self choice

Self can select only proposals produced by Parts, or surfaced primitive cognition (ADR 0104), or request `DELIBERATE`. Primitives have no memories or predictions; Self remains world-blind.

## World blindness

Neither Jev Self arbitration nor generative Self deliberation receives raw WorldState.

## Probability semantics

Decision-model probabilities represent semantic judgment uncertainty. They are not automatically psychological quantities.

## Infrastructure failure

Model/provider failure must remain distinguishable from psychological cognition.

## Relational specificity

Person-specific relational information should not remain embedded indefinitely in unrelated generalized Parts when a dedicated relational representation has formed.

## Provenance isolation

Historical origin information must not automatically participate in current activation retrieval.

## Activation propagation

Part cognition produces no activation cues. Attributed retained thoughts may expand candidate consideration and influence independent activation scoring only on a later immutable snapshot (ADR 0098).

## No raw-prose priming

Do not inject private Part state or unrestricted private monologues into other Parts. ADRs 0093 and 0098 permit attributed, decaying expressed thoughts through later WorldState snapshots.

## Recognition without bidding

An activated Part may provide recognition or context without proposing external behavior.

## Conservative consolidation

Offline cognitive restructuring should prefer preserving existing distinctions when evidence for structural change is weak.

## Task persistence

Task persistence belongs to Parts through mechanisms such as stickiness and ongoing strategy. Do not add an Agent-wide task goal merely to preserve continuity. Stickiness preserves candidate consideration while a concern remains unresolved; it is distinct from activation, emotional charge, bid strength, and authority.

## Execution order

A Part may maintain an ordered behavioral strategy. This does not grant the Part continuous external control and does not create a global plan. Self remains the chooser at later decision points.

## External execution

External action execution belongs outside the psychological architecture. Prismatic Architecture selects behavior and hands it off to the appropriate external interface. Execution status may later return as objective WorldState facts.

## Automation boundary

Generic automated tasks and background job systems are not part of Prismatic Architecture cognition. Prediction evaluation scheduling remains part of Part learning and is not equivalent to task automation.

## Therapy parity

Therapeutic conversation must interact through normal Agent interfaces and cognitive processes. It must not receive privileged Part mutation authority.

## One open prediction

A Part may normally carry only one unresolved prediction.

## Prediction continuity

New evidence should continue, revise, resolve, invalidate, or abandon the current prediction rather than continuously stacking forecasts. Revisions preserve prior versions.

## Prediction context

Committed predictions preserve Part-selected experiential context while relevant context is available (full thread chat and decaying shared thoughts under ADR 0093); they do not copy the complete WorldState.

## Prediction breadth

Predictions are not restricted to behavioral bids or paired selected/non-selected forecasts.

## Waking episodic encoding

Meaningful prediction outcomes may form subjective episodic memories during waking cognition; sleep later consolidates them.

## Waking memory formation

Under ADR 0098, ordinary waking memory formation occurs only through prediction outcome reflection. Offline development and explicit researcher operations remain separate paths; prior memories remain preserved.

## Spike distinction

Activation spike, activation level, emotional charge, stickiness, and prediction confidence remain distinct. A spike may be supplied to its owning Part and may invite prediction/encoding, without fixed thresholds or automatic consequences.

## Motivated relational descriptions

Part names express feelings or motivations in fewer than six words when authored or renamed. Missions express the Part's view of what serves the Agent; strategies and driving relational beliefs remain distinct. Generalized Parts use broad subjects; specific relational Parts may retain their referents. Runtime validates representation but does not invent ego-centric motives or erase developmental history to enforce semantic style. See ADR 0092.

## Cognition products

Under ADR 0098, Part cognition returns only interpretation, thought, evidenceSummary and an optional proposal. Ordinary waking memory formation and persistent Part mutation occur through prediction outcome reflection, not the cognition result.

## Identity Trait continuity

Identity content has no fixed psychological categories: authored question-and-answer Traits provide persistent self-definition. Editing a Trait preserves its ID and creation timestamp; duplication assigns a new ID and creation timestamp. Deletion and migration preserve previous Identity versions. Keywords support context search without granting cognitive authority or access (ADR 0099).

Identity Trait roles (ADR 0101): only `self_definition` Traits are supplied to Self. `autobiographical` Traits are researcher-authored background stored alongside self-definition, not authoritative autobiography or shared Part memory. Runtime filters them before arbitration and deliberation; no Part access is added.

## Continuous primitive appraisal

All configured primitives are independently scored alongside candidate Parts against the same immutable snapshot, then separately filtered by editable thresholds. Identity temperament affects primitive appraisal only. Part correctness, Identity alignment and maturity do not determine Part activation. Primitive scores and subjective outputs are not authoritative world truth or automatic Part mutation instructions.

## Quality-guided deliberation (ADR 0105)

Self chooses an existing bid or `DELIBERATE`. One ordered, world-blind inquiry generation selects a primary and optional supporting C quality before identifying missing information, targets and one question. Qualities are not choices or motivations. Selected Part inquiry bids use their original targets and question. Participants answer and retain, replace or withdraw their own current bid in one generation; other bids remain unchanged. Attributed responses return to the same bounded arbitration. See [ADR 0105](decisions/0105-quality-guided-self-deliberation.md).

## Optional post-deliberation activation (ADR 0108)

The per-Agent `reevaluateAfterDeliberation` switch defaults to false. When enabled, completed inquiry responses enter a new immutable, attributed subjective snapshot before activation is re-evaluated. Remaining active contributors retain bids; newly active contributors generate cognition; inactive contributors leave Self’s choice set. Self remains world-blind and ordinary deliberation limits apply. See [ADR 0108](decisions/0108-post-deliberation-activation.md).

ADR 0110: Self choice receives complete mediated contribution and inquiry history for the cycle, with only current bids selectable. NOTHING is available only after two completed deliberation rounds. Self remains world-blind; historical contributions confer no renewed action authority.

## Score-based Self selection (ADR 0112)

Self arbitration now uses graded Scores and conservative marginal set selection, superseding single Choice arbitration. Only mediated current proposals are selectable; Identity guides and Self remains world-blind. See [ADR 0112](decisions/0112-score-based-self-selection.md).

## External speech realization (ADR 0113)

The chat Executor realizes selected consecutive Say commands through the Agent-selected generative provider using only selected intentions and speech-tagged Identity Traits. This is expression, not arbitration. Original proposals remain preserved, while speech text and source IDs record what was actually emitted. Self remains world-blind. See [ADR 0113](decisions/0113-identity-guided-speech-realization.md).

Explicit permanent researcher deletion of a complete Agent is an administrative exception to history preservation (ADR 0115). Ordinary updates, rollback, archival and cognitive development continue to preserve immutable history.

ADR 0118 restricts prediction reflection to subtle append-only beliefs, mission-serving strategies, and How I think nuances. Part names and missions remain unchanged. Confidence shifts are tiny and linguistic; subjective beliefs may be false or formed from trusted testimony. Runtime preserves existing entries and rejects other prediction-driven Part edits.

ADR 0120 supersedes linguistic-only prediction confidence: Parts start at 100% beliefConfidence, gain 1 percentage point per correct resolved outcome and lose 5/12 point per incorrect one, clamped to 0–100%. Predictions support existing beliefs and inherit current Part confidence; subjective thoughts retain conviction. Additive learning and unchanged names/missions remain enforced.

ADR 0123 adds independent JEV subjective-memory recall and selectable memory-based Part candidate discovery. Recall uses current explicitly referenced stored contents (legacy originating-Part fallback under ADR 0125), timestamps and functional relevance; cross-owner scanning is scorer-only, followed by ordinary Part activation. Self and primitives gain no memory access. Operational recall threshold/count are configurable; existing version history is preserved.

## Ordered generation boundary (ADR 0131)

Construction, independent subjective memory evidence and initial cognition may share one ordered generative request. Runtime validates scope, memory IDs, unique continuation and unresolved predictions before committing products. Different disposition/entity bindings remain independent, and Self receives only mediated outputs.

Researcher disposition deletion appends a tombstone version and removes the disposition from live listings, activation and consolidation inputs while preserving saved versions and references. Researcher rollback appends a new current version from a selected historical disposition; it never erases intervening history. These administrative operations grant no cognitive authority.

## Concern inheritance (ADR 0154)

Prediction correctness never manufactures motivation. Only offline institutionalization may establish a newly inherited concern from cited originating and subsequent expressed cognition. Temporary prediction-bound dispositions remain relevance-only; audit citations do not grant online memory access, activation or authority.

[ADR 0160](decisions/0160-disposition-memory-synthesis.md) adds optional disposition-scoped sleep synthesis. New subjective memories preserve source-version lineage; separately enabled retrieval replacement affects only that disposition, preserving original records and other scopes. Inputs are captured before sleep writes; activation selects review, not a required conclusion.

Terminology: [ADR 0161](decisions/0161-temporary-prediction-bound-dispositions.md) names ADR 0138’s temporary relevance scaffolds **Temporary Prediction-Bound Dispositions**; existing serialized field names remain compatible.
## Historical prediction evidence (ADR 0180)

Sleep prediction review uses recorded subjective memories, never routine raw-world archive replay or invented private state. Retrospective support is distinct from prospective success; the write time of a later report cannot establish when its reported event occurred. Counterfactual benefits remain hypotheses. Review does not bypass ordinary usefulness, lifecycle or institutionalization gates. Cognitive-strategy predictions use ordinary dispositions without privileged metacognitive authority. See [ADR 0180](decisions/0180-sleep-prediction-evidence-reconciliation.md).

## Independent prediction evidence (ADR 0181)

Prediction evidence is grouped by underlying experience, not memory count or reinterpretation. Historical sources cannot become prospective through rewriting or recollection. Sleep searches for contrary and indeterminate outcomes independently of a disposition’s relevance preferences. New evidential confidence requires new independent outcome evidence; subjective conviction remains distinct. See [ADR 0181](decisions/0181-independent-contradiction-aware-prediction-evidence.md).
