export type ExecutiveState =
  | "S0"
  | "S1"
  | "S2"
  | "S3"
  | "S4"
  | "S5"
  | "S6"
  | "S7"
  | "SX"
  | "SH";

export type ModuleStatus = "idle" | "active" | "complete" | "suspended";

export type TensionLevel = "none" | "low" | "medium" | "high" | "critical";

// Core architectural modules (parent systems from KOAN AI Blueprint)
export interface CoreModule {
  id: "SCA" | "CEA" | "EEA" | "SARA" | "NSA";
  name: string;
  fullName: string;
  description: string;
  metaphor: string;
  phase: string;
  status: ModuleStatus;
  insights: string[];
  tensions: Tension[];
}

// NSA v10 Executive Function sub-modules (RFA - Razonamiento Fluido Artificial)
export type ExecutiveModuleId = "FCA" | "ITA" | "RSE" | "SSP" | "MAC";

export interface ExecutiveModule {
  id: ExecutiveModuleId;
  name: string;
  fullName: string;
  type: string;
  description: string;
  metaphor: string;
  status: ModuleStatus;
  feedingSystems: string[];
  currentOutput: string;
}

// Doctrinal Principles (Cosmic Architecture)
export type DoctrinePrincipleId = "EACA" | "ACCA" | "DCEI" | "PSEA" | "PT";

export interface DoctrinePrinciple {
  id: DoctrinePrincipleId;
  name: string;
  fullName: string;
  description: string;
  isActive: boolean;
}

export interface Tension {
  id: string;
  type: "ethical" | "epistemic" | "risk" | "axiological";
  level: TensionLevel;
  description: string;
  conflictingValues?: string[];
  missingEvidence?: string[];
  riskFactors?: string[];
  detectedBy?: ExecutiveModuleId;
}

export interface StateInfo {
  id: ExecutiveState;
  name: string;
  description: string;
  activeModules?: string[];
}

export type DilemmaType =
  | "INSTITUTIONAL"
  | "ORGANIZATIONAL"
  | "PERSONAL"
  | "EXISTENTIAL";

export interface SynthesisOutput {
  dilemmaType: DilemmaType;
  synthesis: string;
  recommendation: string;
  risks: string[];
  uncertainties: string[];
  humanReviewPoints: string[];
  limitsNote: string;
  personalOutput?: PersonalSynthesisOutput;
  executiveTrace?: ExecutiveFunctionTrace;
}

export interface ExecutiveFunctionTrace {
  fcaAdaptations: string[];
  itaTensionsDetected: string[];
  rseModulations: string[];
  sspSectorContext: string;
  macCoherenceCheck: string;
}

export interface PersonalSynthesisOutput {
  humanAcknowledgment: string;
  valuesInTension: string[];
  ethicalOptions: EthicalOption[];
  guidingQuestions: string[];
  limitsAndCareNote: string;
}

export interface EthicalOption {
  description: string;
  humanRisks: string[];
}

export interface TimelineEntry {
  id: string;
  timestamp: Date;
  query: string;
  state: ExecutiveState;
  output?: SynthesisOutput;
}

export interface KoanState {
  currentState: ExecutiveState;
  previousState: ExecutiveState | null;
  modules: CoreModule[];
  executiveModules: ExecutiveModule[];
  doctrinePrinciples: DoctrinePrinciple[];
  overallTensionLevel: TensionLevel;
  output: SynthesisOutput | null;
  timeline: TimelineEntry[];
  isProcessing: boolean;
  isSuspended: boolean;
  needsHumanReview: boolean;
}
// ==========================
// SOC Pipeline (KOAN Orchestrator -> LLM Expressor)
// ==========================

export type SocContextType = DilemmaType;

export type SocTone =
  | "warm_prudent"
  | "neutral_professional"
  | "sober_reflective";
export type SocRegister = "human" | "professional" | "institutional";
export type EmotionalBandwidth = "low" | "medium" | "high";

export interface SemanticPlanOption {
  option: string;
  notes?: string;
}

export interface SemanticPlanRisk {
  risk: string;
  severity: "low" | "mid" | "high";
  mitigation?: string;
}

export interface SemanticPlan {
  context_summary: string;
  values_in_tension: string[];
  options_without_ranking: SemanticPlanOption[];
  risks: SemanticPlanRisk[];
  uncertainties: string[];
  reflection_questions: string[];
  human_review_points: string[];
  limits_note: string;
}

export interface SocContract {
  soc_version: "1.0";
  context_type: SocContextType;

  communicative_intent: {
    primary:
      | "ethical_accompaniment"
      | "ethical_analysis"
      | "prudential_guidance"
      | "meaning_reflection";
    secondary?: string[];
  };

  expressive_constraints: {
    tone: SocTone;
    register: SocRegister;
    emotional_bandwidth: EmotionalBandwidth;
    metaphors_allowed: boolean;
    questions_encouraged: boolean;
  };

  structural_blueprint: string[];

  prohibited_moves: string[];

  human_authority_clause: {
    decision_owner:
      | "human"
      | "organizational_leader"
      | "institutional_humans"
      | "self";
    ai_role: string;
    explicit_limit_statement_required: boolean;
  };

  ethical_frame?: {
    values_in_tension?: string[];
    non_negotiables?: string[];
    risks_to_highlight?: string[];
    uncertainties_to_surface?: string[];
  };
}

export interface ExecStateSummary {
  final_state: ExecutiveState; // S7 | SX | SH
  flags: string[];
  indices: {
    tension: number;
    uncertainty: number;
    harm_risk: number;
    ipi: number;
  };
}

export interface KoanOrchestratorOutput {
  soc: SocContract;
  semantic_plan: SemanticPlan;
  exec_state: ExecStateSummary;
}
