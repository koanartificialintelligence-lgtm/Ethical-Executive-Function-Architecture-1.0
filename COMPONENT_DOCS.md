# KOAN AI Component Architecture

## Component Hierarchy

```
KoanInterface (Main Container)
├── WelcomeScreen (Initial state)
│   └── QueryInput (Floating)
├── Header
│   ├── Logo & Title
│   └── Status Indicators
├── QueryInput
├── Left Column (40%)
│   ├── StateVisualizer
│   │   └── State Cards (S0-S7)
│   └── Core Modules
│       ├── ModuleCard (SCA)
│       ├── ModuleCard (CEA)
│       ├── ModuleCard (EEA)
│       ├── ModuleCard (SARA)
│       └── ModuleCard (NSA)
├── Right Column (60%)
│   ├── Controls Row
│   │   ├── HumanOverrideControls
│   │   │   ├── Suspend Button
│   │   │   └── Request Review Button
│   │   └── TensionIndicator
│   └── SynthesisOutputPanel
├── LongitudinalTimeline
└── Dialogs
    ├── ModuleDetailDialog
    └── TensionDetailDialog
```

## Core Components

### 1. KoanInterface.tsx
**Purpose**: Main orchestrator component that manages state and coordinates all child components.

**State Management**:
- `currentState`: Active executive state (S0-S7, SX, SH)
- `modules`: Array of 5 core processing modules
- `overallTensionLevel`: Aggregated tension level
- `output`: Final synthesis output
- `timeline`: Historical decisions
- `isProcessing`: Whether currently processing
- `isSuspended`: Whether suspended
- `needsHumanReview`: Whether human review required

**Key Features**:
- Automatic state progression (2s per state)
- Mock data generation for demonstration
- Dialog management for details
- Welcome screen for first-time users

**Props**: None (root component)

---

### 2. WelcomeScreen.tsx
**Purpose**: Initial landing experience that introduces KOAN AI principles.

**Features**:
- Animated logo entrance
- Key principles display (Prudent, Transparent, Assistive)
- Explanatory text about deliberative reasoning
- Ready state indicator

**When Shown**: 
- No queries submitted yet
- Timeline is empty
- Not currently processing

**Props**: None

---

### 3. StateVisualizer.tsx
**Purpose**: Displays all 8 executive states (S0-S7) with current state highlighted.

**Features**:
- Sequential state cards with descriptions
- Pulsing glow on active state
- Completion indicators
- Suspended state styling (red)
- Clickable for state inspection

**Props**:
```typescript
{
  currentState: ExecutiveState;
  onStateClick?: (state: ExecutiveState) => void;
  isSuspended: boolean;
}
```

**Visual States**:
- **Active**: Cyan glow, pulsing border, scaled up
- **Complete**: Cyan dot indicator
- **Future**: Dimmed, low opacity
- **Suspended**: Red glow instead of cyan

---

### 4. ModuleCard.tsx
**Purpose**: Displays status and insights of individual core modules (SCA, CEA, EEA, SARA, NSA).

**Features**:
- Status icon (loading, complete, suspended, idle)
- Insight bullets (first 2 visible)
- Tension alerts with counts
- Hover effects and background gradients
- Status badge at bottom

**Props**:
```typescript
{
  module: CoreModule;
  onExpand?: (moduleId: string) => void;
}
```

**Module Info**:
- **SCA**: Communication & stakeholder analysis
- **CEA**: Ethical coherence auditing
- **EEA**: Epistemic verification
- **SARA**: Symbolic & cultural integration
- **NSA**: Synthesis integration

---

### 5. TensionIndicator.tsx
**Purpose**: Monitors and displays ethical/epistemic tensions in real-time.

**Features**:
- Color-coded by severity (none → critical)
- Animated glow for high tensions
- Breakdown by type (ethical, epistemic, risk)
- Clickable to view detailed breakdown

**Props**:
```typescript
{
  level: TensionLevel;
  tensions: Tension[];
  onClick?: () => void;
}
```

**Tension Levels**:
- `none`: Gray, no alert
- `low`: Cyan, info icon
- `medium`: Amber, warning icon
- `high`: Amber, pulsing warning
- `critical`: Red, pulsing alert

---

### 6. HumanOverrideControls.tsx
**Purpose**: Provides always-available human control mechanisms.

**Features**:
- Suspend (SX) button - halts processing
- Request Review (SH) button - triggers oversight
- Visual state indicators
- Animated backgrounds when active
- Info text about absolute human authority

**Props**:
```typescript
{
  isSuspended: boolean;
  needsHumanReview: boolean;
  onSuspend: () => void;
  onRequestReview: () => void;
  disabled?: boolean;
}
```

**Critical Design Principle**: 
These controls can NEVER be disabled except when already in their active state.

---

### 7. SynthesisOutputPanel.tsx
**Purpose**: Displays the final six-part structured response with typing animation.

**Features**:
- Character-by-character reveal (20ms per char)
- Structured sections (Synthesis, Recommendation, etc.)
- Blinking cursor during typing
- Scroll area for long content
- Processing status footer

**Props**:
```typescript
{
  output: SynthesisOutput | null;
  isVisible: boolean;
}
```

**Output Structure**:
1. Synthesis
2. Recommendation
3. Risks & Tensions
4. Uncertainties
5. Human Review Points
6. Limits Note

---

### 8. LongitudinalTimeline.tsx
**Purpose**: Shows historical queries and decisions for coherence checking.

**Features**:
- Vertical timeline with dots
- Most recent 5 entries shown
- Timestamp and query preview
- Synthesis preview if available
- Click to view full details

**Props**:
```typescript
{
  entries: TimelineEntry[];
  onEntryClick?: (entry: TimelineEntry) => void;
}
```

---

### 9. QueryInput.tsx
**Purpose**: Text area for submitting ethical queries.

**Features**:
- Multi-line textarea
- Character count
- Submit button with hover effects
- Disabled during processing
- Instructional text

**Props**:
```typescript
{
  onSubmit: (query: string) => void;
  disabled?: boolean;
  placeholder?: string;
}
```

---

## Shared Styles & Utilities

### CSS Classes (index.css)

**`.noise-bg`**
- Adds subtle noise texture overlay
- Prevents sterile flatness

**`.glass-panel`**
- Frosted glass effect
- 20px blur with cyan border
- Deep shadow for depth

**`.grid-pattern`**
- Faint geometric grid overlay
- 64px × 64px spacing
- 5% opacity cyan lines

### Color Tokens

```css
--koan-base: #0A0E14      /* Deep charcoal */
--koan-cyan: #00D9FF      /* Electric cyan */
--koan-amber: #FFA726     /* Amber warning */
--koan-red: #FF4757       /* Critical red */
--koan-gray: #B0B8C1      /* Neutral gray */
```

### Typography

- **Display**: `font-['Space_Grotesk']` - 900 weight, all-caps
- **Body**: `font-['JetBrains_Mono']` - 400 weight
- **Accents**: `font-['Space_Grotesk']` - 700 weight

### Motion Patterns

**State Transitions**: 200ms stagger, ease-in-out
**Pulse Animation**: 1.5s cycle, opacity 1 → 0.3 → 1
**Glow Effect**: `box-shadow: 0 0 20px rgba(0, 217, 255, 0.3)`
**Typing Speed**: 20ms per character (50 chars/sec)

---

## Data Flow

```
User Input (Query)
    ↓
KoanInterface.handleQuerySubmit()
    ↓
State: S0 → S1 → S2 → S3 → S4 → S5 → S6 → S7
    ↓
At S3-S4: Modules activate, tensions detected
    ↓
At S5: High tension → auto-trigger Human Review
    ↓
At S7: Generate SynthesisOutput
    ↓
Display in SynthesisOutputPanel with typing effect
    ↓
Add to Timeline
```

---

## Extension Points

### Adding New Modules
1. Update `CoreModule` type in `types/koan.ts`
2. Add module logic in `generateMockModules()`
3. Add card colors in `ModuleCard.tsx`
4. Module will auto-appear in interface

### Adding New States
1. Update `ExecutiveState` type
2. Add state info to `STATES` array in `StateVisualizer`
3. Update state sequence in `KoanInterface`

### Customizing Timing
Edit `setTimeout` duration in `KoanInterface.tsx`:
```typescript
}, 2000); // Change this value (milliseconds)
```

### Changing Tension Thresholds
Modify logic in `calculateOverallTension()`:
```typescript
if (allTensions.some(t => t.level === 'critical')) return 'critical';
```

---

## Best Practices

### Component Design
- ✅ Keep components focused and single-purpose
- ✅ Use TypeScript for all props and state
- ✅ Leverage Framer Motion for animations
- ✅ Apply glass-panel class for consistency

### Animation Guidelines
- ✅ Use 200-300ms for quick interactions
- ✅ Use 1-2s for ambient/pulsing effects
- ✅ Stagger child animations by 100ms
- ✅ Use easeInOut for most transitions

### Accessibility
- ✅ All buttons have clear labels
- ✅ Color is not the only indicator
- ✅ Text is readable (14px minimum)
- ✅ Animations respect motion preferences

### Performance
- ✅ Lazy load dialog contents
- ✅ Virtualize timeline if > 100 entries
- ✅ Debounce expensive operations
- ✅ Use CSS for simple animations

---

## Testing Scenarios

### Happy Path
1. Submit query
2. Watch states progress
3. Review tensions (should show medium)
4. Check modules for insights
5. Read synthesis output
6. Verify timeline entry added

### Suspension Flow
1. Submit query
2. Wait for S3
3. Click Suspend
4. Verify red border appears
5. Click Suspend again
6. Processing resumes

### Human Review Flow
1. Submit complex query
2. Wait for S5
3. Auto-triggered review appears
4. Click to acknowledge
5. Processing continues to S7

### Timeline Navigation
1. Submit 3 different queries
2. Click timeline entry
3. Compare past reasoning
4. Verify consistency

---

## Troubleshooting

**States not progressing**
- Check console for errors
- Verify `isProcessing` is true
- Check if suspended (red border)

**Animations choppy**
- Reduce stagger delays
- Simplify motion variants
- Check browser performance

**Typing too fast/slow**
- Adjust interval in `SynthesisOutputPanel`
- Default: 20ms per character

**Module cards not showing**
- Verify `generateMockModules()` runs
- Check state >= S3 for insights
- Confirm module data structure

---

Built with deliberation. Designed for discernment.
