# KOAN AI — Ethical Executive Function Interface

A deliberative interface for an Ethical Executive Function AI system designed for TEMPO Labs. KOAN AI visualizes the AI's internal reasoning process as it moves through seven executive states (S0–S7), surfacing ethical tensions, epistemic uncertainties, and decision points.

## Overview

KOAN AI is not a conversational assistant—it is a **deliberative interface** for ethical reasoning. The user is positioned as the ultimate authority, with the AI serving as a reflective assistant that illuminates rather than dictates.

## Key Features

### 🧠 Executive States (S0-S7)
- **S0**: Query Reception - Prudent reception and initial assessment
- **S1**: Contextual Analysis - Context integration and framework selection
- **S2**: Ethical Framework Selection - Selection of ethical reasoning framework
- **S3**: Multi-Module Processing - Parallel processing across core modules
- **S4**: Integration & Synthesis - Integration of module outputs
- **S5**: Risk Assessment - Risk evaluation and mitigation
- **S6**: Coherence Verification - Longitudinal coherence check
- **S7**: Output Generation - Final synthesis and recommendation

### 🔧 Core Modules

#### SCA - Sensibilidad Comunicativa Artificial
Analyzes communicative impact, identifies stakeholders, and assesses relational risks.

#### CEA - Conciencia Ética Artificial
Audits ethical coherence, identifies moral risks, and determines need for human review.

#### EEA - Experiencia Epistémica Artificial
Verifies knowledge claims, identifies uncertainties, and tracks missing evidence.

#### SARA - Sentido Atencional de Realidad Artificial
Integrates symbolic meaning, cultural context, and civilizational impact.

#### NSA - Núcleo de Síntesis Artificial
Integrates all module outputs into coherent preliminary synthesis.

### 🎛️ Human Override Controls

- **Suspend (SX)**: Halt processing immediately at any point
- **Request Human Review (SH)**: Trigger human oversight for high-stakes decisions

These controls are **always available** and can never be disabled. Human authority is absolute.

### ⚠️ Tension Monitoring

Real-time detection and visualization of:
- **Ethical tensions**: Conflicts between values (autonomy, beneficence, justice)
- **Epistemic tensions**: Knowledge gaps and uncertainties
- **Risk factors**: Potential harms and unintended consequences

### 📊 Synthesis Output

Six-part structured response format:
1. **Synthesis**: Clear, sober summary of what's at stake
2. **Recommendation**: Prudent guidance (not orders)
3. **Risks & Tensions**: What must be monitored
4. **Uncertainties**: Explicit unknowns
5. **Human Review Points**: Where human judgment is required
6. **Limits Note**: Reminder that AI is assistive, not decisive

### 🕐 Longitudinal Coherence

Timeline view of past decisions and reasoning chains, allowing users to:
- Audit consistency over time
- Compare current reasoning with past sessions
- Identify patterns and precedents

## Design System

### Visual Archetype
**HUD / Glassmorphism with Philosophical Brutalism**

Merges technical precision (dark mode, translucent layers, glowing accents) with raw, uncompromising clarity (thick borders, high contrast, unapologetic hierarchy).

### Color Palette
- **Base**: Deep charcoal (#0A0E14) with navy undertones
- **Primary**: Electric cyan (#00D9FF) for active states and actions
- **Warning**: Amber (#FFA726) for tensions and uncertainties
- **Critical**: Neon red (#FF4757) for suspension and human review triggers
- **Neutral**: Warm gray (#B0B8C1) for inactive elements

### Typography
- **Display**: Space Grotesk (900 weight, all-caps, tracked out)
- **Body**: JetBrains Mono (400 weight) for technical precision
- **Accents**: Space Grotesk (700 weight) for urgency

### Effects
- Frosted glass panels with 20px blur
- Pulsing glow effects for active states
- Character-by-character typing animation for output
- Smooth state transitions with 200ms stagger

## Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for accessible components
- **Lucide React** for icons
- **date-fns** for date formatting

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── koan/
│       ├── KoanInterface.tsx        # Main interface component
│       ├── StateVisualizer.tsx      # S0-S7 state display
│       ├── ModuleCard.tsx           # Core module cards
│       ├── TensionIndicator.tsx     # Tension monitoring
│       ├── SynthesisOutputPanel.tsx # Output display
│       ├── HumanOverrideControls.tsx # Suspend/Review controls
│       ├── LongitudinalTimeline.tsx # Historical decisions
│       ├── QueryInput.tsx           # Query submission
│       └── index.ts                 # Exports
├── types/
│   └── koan.ts                      # TypeScript types
└── index.css                        # Global styles & design tokens
```

## Design Principles

> **This interface is not conversational — it is deliberative.**

Every element reinforces the gravity of ethical reasoning. The user must feel like they are operating a precision instrument, not chatting with a bot.

### Core Principles

1. **No impulsivity**: Never respond without completing regulatory execution
2. **Prudent incrementalism**: Never advance faster than ethical understanding allows
3. **Linguistic sobriety**: Language clarifies, never persuades
4. **No moral authority**: Never position as judge or final voice
5. **Human supervision**: Always defer high-impact decisions to humans

## License

Proprietary - TEMPO Labs

---

**Built with deliberation, not haste. Designed for discernment, not speed.**
