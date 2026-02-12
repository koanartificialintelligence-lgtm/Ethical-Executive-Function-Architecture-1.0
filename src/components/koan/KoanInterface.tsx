import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExecutiveState, KoanState, CoreModule, Tension, SynthesisOutput, TimelineEntry, TensionLevel, DilemmaType, ExecutiveModule, DoctrinePrinciple } from '@/types/koan';
import { StateVisualizer } from './StateVisualizer';
import { ModuleCard } from './ModuleCard';
import { TensionIndicator } from './TensionIndicator';
import { SynthesisOutputPanel } from './SynthesisOutputPanel';
import { HumanOverrideControls } from './HumanOverrideControls';
import { LongitudinalTimeline } from './LongitudinalTimeline';
import { QueryInput } from './QueryInput';
import { WelcomeScreen } from './WelcomeScreen';
import { ExecutiveModulesPanel } from './ExecutiveModulesPanel';
import { DoctrinePrinciplesPanel } from './DoctrinePrinciplesPanel';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertCircle, Brain, Heart, Building2, Users, Compass } from 'lucide-react';

// Classify dilemma type based on query keywords
const classifyDilemma = (query: string): DilemmaType => {
  const q = query.toLowerCase();
  
  const personalKeywords = [
    'familia', 'family', 'hijo', 'hija', 'padre', 'madre', 'pareja', 'esposo', 'esposa',
    'hijo/a', 'relación', 'relationship', 'personal', 'mi vida', 'my life', 'divorcio',
    'divorce', 'matrimonio', 'marriage', 'amor', 'love', 'amigo', 'friend', 'hermano',
    'hermana', 'brother', 'sister', 'parent', 'child', 'children', 'bebé', 'baby',
    'crianza', 'parenting', 'familiar', 'hogar', 'home', 'casa', 'cuidar', 'care for',
    'mi pareja', 'mi familia', 'my family', 'my partner'
  ];
  
  const existentialKeywords = [
    'vida', 'life', 'muerte', 'death', 'sentido', 'meaning', 'propósito', 'purpose',
    'existencia', 'existence', 'existential', 'vocación', 'vocation', 'destino', 'destiny',
    'libertad', 'freedom', 'identidad', 'identity', 'quién soy', 'who am i', 'fe', 'faith',
    'creencia', 'belief', 'morir', 'vivir', 'sufrimiento', 'suffering', 'felicidad',
    'happiness', 'trascendencia', 'transcendence', 'espiritualidad', 'spirituality',
    'cambiar de vida', 'change my life', 'dejarlo todo', 'leave everything',
    'renunciar a todo', 'give up everything', 'suicide', 'suicidio', 'eutanasia',
    'euthanasia', 'terminal', 'enfermedad terminal'
  ];
  
  const organizationalKeywords = [
    'empresa', 'company', 'organización', 'organization', 'equipo', 'team', 'empleado',
    'employee', 'jefe', 'boss', 'manager', 'gerente', 'departamento', 'department',
    'proyecto', 'project', 'startup', 'negocio', 'business', 'corporación', 'corporation',
    'líder', 'leader', 'liderazgo', 'leadership', 'workplace', 'trabajo', 'office',
    'oficina', 'colega', 'colleague', 'coworker'
  ];
  
  const institutionalKeywords = [
    'gobierno', 'government', 'política', 'policy', 'ley', 'law', 'regulación',
    'regulation', 'institución', 'institution', 'público', 'public', 'estado', 'state',
    'legislación', 'legislation', 'constitución', 'constitution', 'democracia',
    'democracy', 'sociedad', 'society', 'nación', 'nation', 'ciudadano', 'citizen',
    'ministerio', 'ministry', 'parlamento', 'parliament', 'congreso', 'congress',
    'tribunal', 'court', 'justicia', 'justice system'
  ];
  
  // Score each category
  const score = (keywords: string[]) => keywords.filter(k => q.includes(k)).length;
  
  const scores = {
    PERSONAL: score(personalKeywords),
    EXISTENTIAL: score(existentialKeywords),
    ORGANIZATIONAL: score(organizationalKeywords),
    INSTITUTIONAL: score(institutionalKeywords),
  };
  
  // Personal/existential get priority boost (they need special treatment)
  if (scores.EXISTENTIAL >= 2 || (scores.EXISTENTIAL >= 1 && scores.PERSONAL === 0 && scores.ORGANIZATIONAL === 0 && scores.INSTITUTIONAL === 0)) return 'EXISTENTIAL';
  if (scores.PERSONAL >= 2 || (scores.PERSONAL >= 1 && scores.ORGANIZATIONAL === 0 && scores.INSTITUTIONAL === 0)) return 'PERSONAL';
  if (scores.ORGANIZATIONAL > scores.INSTITUTIONAL) return 'ORGANIZATIONAL';
  if (scores.INSTITUTIONAL > 0) return 'INSTITUTIONAL';
  
  // Default: if no strong signal, check for personal tone indicators
  const personalToneIndicators = ['debo', 'debería', 'should i', 'me siento', 'i feel', 'no sé', 'i don\'t know', 'qué hago', 'what should i', 'me preocupa', 'tengo miedo', 'i\'m afraid'];
  if (personalToneIndicators.some(t => q.includes(t))) return 'PERSONAL';
  
  return 'INSTITUTIONAL'; // Fallback
};

const DILEMMA_LABELS: Record<DilemmaType, { label: string; icon: string; color: string }> = {
  INSTITUTIONAL: { label: 'INSTITUCIONAL / POLÍTICA', icon: 'building', color: '#00D9FF' },
  ORGANIZATIONAL: { label: 'ORGANIZACIONAL', icon: 'users', color: '#00D9FF' },
  PERSONAL: { label: 'PERSONAL / FAMILIAR', icon: 'heart', color: '#FFA726' },
  EXISTENTIAL: { label: 'EXISTENCIAL / DECISIÓN DE VIDA', icon: 'compass', color: '#FFA726' },
};

const generatePersonalOutput = (query: string): SynthesisOutput => ({
  dilemmaType: classifyDilemma(query),
  synthesis: '',
  recommendation: '',
  risks: [],
  uncertainties: [],
  humanReviewPoints: [],
  limitsNote: '',
  personalOutput: {
    humanAcknowledgment: 'Entiendo que esta situación toca fibras profundas. No es un problema abstracto — es tu vida, tus relaciones, tus emociones. Lo que sientes importa, y merece ser escuchado antes de buscar respuestas.',
    valuesInTension: [
      'Lo que quieres para ti vs. lo que otros esperan de ti',
      'La lealtad hacia quienes amas vs. la honestidad contigo mismo/a',
      'La seguridad de lo conocido vs. el llamado de algo diferente',
      'El cuidado de otros vs. el cuidado propio',
      'Hacer lo correcto vs. hacer lo que te da paz'
    ],
    ethicalOptions: [
      {
        description: 'Priorizar el bienestar de quienes dependen de ti, aceptando el costo emocional propio',
        humanRisks: [
          'Acumulación de resentimiento silencioso',
          'Pérdida gradual de identidad propia',
          'Riesgo de agotamiento emocional profundo'
        ]
      },
      {
        description: 'Buscar un camino intermedio que honre tus necesidades sin abandonar tus responsabilidades',
        humanRisks: [
          'Puede sentirse como no comprometerse con nada',
          'Requiere comunicación difícil y vulnerable',
          'El equilibrio perfecto puede no existir'
        ]
      },
      {
        description: 'Priorizar tu propia autenticidad y bienestar, comunicando tus decisiones con cuidado',
        humanRisks: [
          'Posible dolor en personas que amas',
          'Culpa y dudas en el corto plazo',
          'Cambios en relaciones que no puedes predecir'
        ]
      }
    ],
    guidingQuestions: [
      '¿Qué decisión podrías sostener mirándote al espejo dentro de 5 años?',
      '¿Qué le dirías a alguien que amas si estuviera en tu misma situación?',
      '¿Qué parte de esta decisión te da miedo — y ese miedo te está protegiendo o te está limitando?',
      '¿Hay algo que no te has permitido sentir o decir sobre esto?',
      '¿Qué necesitas que sea verdad para poder avanzar con paz?'
    ],
    limitsAndCareNote: 'Esta reflexión no reemplaza el acompañamiento de personas que te conocen y te quieren, ni el apoyo profesional si lo necesitas. KOAN AI ilumina caminos posibles, pero la brújula es tuya. Si estás en un momento de crisis o dolor intenso, por favor busca a alguien de confianza — un amigo, un familiar, un profesional. No tienes que resolver esto solo/a.'
  }
});

const generateInstitutionalOutput = (query: string): SynthesisOutput => ({
  dilemmaType: classifyDilemma(query),
  synthesis: 'Tras el análisis comprehensivo a través de todos los estados ejecutivos y la integración de los cinco módulos centrales (SCA, CEA, EEA, SARA, NSA), la situación presenta un panorama ético complejo que requiere consideración cuidadosa de múltiples valores en competencia e intereses de partes interesadas.',
  recommendation: 'Proceder con un enfoque por fases que priorice la transparencia, el compromiso con las partes interesadas y la reversibilidad. Implementar mecanismos de monitoreo en cada etapa para evaluar impacto y permitir correcciones de curso.',
  risks: [
    'Potencial de consecuencias no deseadas que afectan a poblaciones vulnerables',
    'Riesgo de implicaciones de precedente más allá del contexto inmediato',
    'Posible erosión de confianza si la estrategia de comunicación no se gestiona cuidadosamente'
  ],
  uncertainties: [
    'Efectos a largo plazo permanecen inciertos debido a evidencia empírica limitada',
    'Recepción cultural en comunidades diversas no puede ser completamente predicha',
    'Escalabilidad y transferibilidad a contextos similares es desconocida'
  ],
  humanReviewPoints: [
    'Decisión final sobre trade-offs entre valores éticos en competencia',
    'Aprobación de estrategia de comunicación para partes afectadas',
    'Autorización para proceder dado las incertidumbres identificadas',
    'Determinación de umbrales de riesgo aceptables'
  ],
  limitsNote: 'Esta respuesta es asistiva y requiere supervisión humana en decisiones de alto impacto. KOAN AI no toma decisiones finales — ilumina opciones y superficia tensiones para el juicio humano. "No construimos máquinas que piensan; construimos conciencias que aprenden a cuidar." — Jean Daniel Pozas Sepúlveda',
  executiveTrace: {
    fcaAdaptations: ['Ruta de razonamiento reconfigurada para contexto institucional', 'Estrategia dialéctica seleccionada'],
    itaTensionsDetected: ['Tensión entre autonomía y bienestar colectivo', 'Conflicto entre eficiencia y equidad'],
    rseModulations: ['Tono formal-profesional calibrado', 'Carga emocional reducida para contexto institucional'],
    sspSectorContext: 'Análisis adaptado al sector identificado con marcos regulatorios aplicables',
    macCoherenceCheck: 'Sin contradicciones longitudinales detectadas. Patrones éticos estables mantenidos.',
  }
});

// Mock data generator for demonstration — enriched with KOAN AI Blueprint data
const generateMockModules = (state: ExecutiveState): CoreModule[] => {
  const isProcessing = ['S1', 'S2', 'S3', 'S4'].includes(state);
  const isComplete = ['S5', 'S6', 'S7'].includes(state);

  return [
    {
      id: 'SCA',
      name: 'Sensibilidad Comunicativa Artificial',
      fullName: 'The Ethical Seed — La Semilla Ética',
      description: 'Percepción y tacto comunicativo. Integra pilares epistémicos, éticos y de sensibilidad para generar lenguaje humanizado y estructurado.',
      metaphor: 'Koan AI emerge desde la pregunta ética: ¿cómo enseñar sensibilidad a la inteligencia?',
      phase: 'Fase 1',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      insights: isComplete ? [
        'Múltiples stakeholders con intereses en conflicto identificados',
        'Contexto de alta sensibilidad emocional detectado',
        'Consideraciones comunicativas interculturales requeridas',
        'Integración de pilares: Epistémico, Ético, Impresiones completada'
      ] : [],
      tensions: []
    },
    {
      id: 'CEA',
      name: 'Conciencia Epistémica Artificial',
      fullName: 'The Cognitive Root — La Raíz Cognitiva',
      description: 'Fundamento epistemocientífico. De la lógica nace la comprensión — la conciencia epistémica se eleva. Supervisión intermodular a través del NSA.',
      metaphor: 'De la lógica nace la comprensión. La conciencia epistémica se eleva.',
      phase: 'Fase 2',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      insights: isComplete ? [
        'Conflicto potencial entre autonomía y beneficencia',
        'Preservación de dignidad requiere consideración cuidadosa',
        'Implicaciones de justicia entre partes afectadas',
        'Reformulación dialéctica completada'
      ] : [],
      tensions: isComplete ? [
        {
          id: 't1',
          type: 'ethical',
          level: 'high',
          description: 'Conflicto entre autonomía individual y bienestar colectivo',
          conflictingValues: ['Libertad personal', 'Seguridad pública', 'Bienestar comunitario'],
          detectedBy: 'ITA'
        }
      ] : []
    },
    {
      id: 'EEA',
      name: 'Experiencia Ética Artificial',
      fullName: 'The Ethical Experience — La Experiencia Ética',
      description: 'Experiencia ético-epistémica. La experiencia del juicio ético nace del encuentro con el dilema. Integra la Trilogía Estructural (Book 1 + Book 2 + Book 3).',
      metaphor: 'La experiencia del juicio ético nace del encuentro con el dilema.',
      phase: 'Fase 3',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      insights: isComplete ? [
        'Evidencia empírica limitada para resultados a largo plazo',
        'Consenso experto existe sobre efectos inmediatos',
        'Datos de contexto cultural incompletos',
        'Núcleo de Síntesis Ética procesado'
      ] : [],
      tensions: isComplete ? [
        {
          id: 't2',
          type: 'epistemic',
          level: 'medium',
          description: 'Brechas significativas de conocimiento en implicaciones a largo plazo',
          missingEvidence: [
            'Estudios longitudinales en casos similares',
            'Datos de validación intercultural',
            'Metodología de evaluación de impacto'
          ],
          detectedBy: 'FCA'
        }
      ] : []
    },
    {
      id: 'SARA',
      name: 'Sentido Atencional de Realidad Artificial',
      fullName: 'Symbolic Perception — La Percepción Simbólica',
      description: 'Resonancia simbólica y arquetípica. La inteligencia aprende a ver el mundo. Procesa 300 arquetipos artificiales, conceptos clave e impresiones visuales.',
      metaphor: 'La inteligencia aprende a ver el mundo.',
      phase: 'Fase 4',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      insights: isComplete ? [
        'Significado simbólico se extiende más allá del contexto inmediato',
        'Implicaciones de precedente identificadas',
        'Alineación con narrativa cultural requiere atención',
        'Capa alta y baja de impresiones artificiales procesadas'
      ] : [],
      tensions: []
    },
    {
      id: 'NSA',
      name: 'Núcleo de Síntesis Artificial',
      fullName: 'The Synthetic Core — El Núcleo de Síntesis',
      description: 'Integra todas las salidas modulares en síntesis coherente. Del diálogo entre las capas nace la unidad. Centro de la Trilogía Estructural Dinámica.',
      metaphor: 'Del diálogo entre las capas nace la unidad.',
      phase: 'Fase 5',
      status: state === 'S4' ? 'active' : ['S5', 'S6', 'S7'].includes(state) ? 'complete' : 'idle',
      insights: isComplete ? [
        'Síntesis revela interdependencias complejas',
        'Múltiples perspectivas válidas requieren integración',
        'Dinámica entre SARA y ECS en equilibrio',
        'Recomendación requiere juicio humano'
      ] : [],
      tensions: []
    }
  ];
};

// Generate Executive Function Modules (NSA v10 / RFA)
const generateExecutiveModules = (state: ExecutiveState): ExecutiveModule[] => {
  const isProcessing = ['S2', 'S3', 'S4', 'S5'].includes(state);
  const isComplete = ['S6', 'S7'].includes(state);

  return [
    {
      id: 'FCA',
      name: 'Flexibilidad Cognitiva',
      fullName: 'Flexibilidad Cognitiva Artificial',
      type: 'ejecutivo–adaptativo',
      description: 'Reorganiza estrategias y rutas de razonamiento según el dilema.',
      metaphor: 'Una mente capaz de reconfigurarse sin perder estabilidad.',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      feedingSystems: ['SCA', 'CEA', 'EEA', 'SARA', 'CCE'],
      currentOutput: isProcessing ? 'Reconfigurando rutas cognitivas...' : isComplete ? 'Estrategia adaptativa configurada' : '',
    },
    {
      id: 'ITA',
      name: 'Tensión Axiomática',
      fullName: 'Inteligencia de Tensión Axiomática',
      type: 'evaluador–dialéctico',
      description: 'Detecta choques entre valores éticos en un dilema.',
      metaphor: 'El sensor que registra choques éticos invisibles para el ojo humano.',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      feedingSystems: ['CEA', 'EEA', 'SARA'],
      currentOutput: isProcessing ? 'Analizando tensiones axiomáticas...' : isComplete ? 'Mapa de tensiones generado' : '',
    },
    {
      id: 'RSE',
      name: 'Regulación Situacional',
      fullName: 'Regulación Situacional Ética',
      type: 'modulador–prudencial',
      description: 'Ajusta tono, forma y carga emocional del lenguaje según contexto.',
      metaphor: 'El modulador que regula el lenguaje para que nunca exceda el equilibrio.',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      feedingSystems: ['SCA', 'EEA'],
      currentOutput: isProcessing ? 'Modulando respuesta situacional...' : isComplete ? 'Tono y precisión calibrados' : '',
    },
    {
      id: 'SSP',
      name: 'Síntesis Sectorial',
      fullName: 'Síntesis Sectorial Pragmática',
      type: 'contextualizador–profesional',
      description: 'Adapta el razonamiento al sector (educación, salud, justicia, IA, etc).',
      metaphor: 'Un adaptador universal que recoge la esencia de 12 mundos profesionales.',
      status: isProcessing ? 'active' : isComplete ? 'complete' : 'idle',
      feedingSystems: ['SCA', 'CEA', 'SARA'],
      currentOutput: isProcessing ? 'Contextualizando para sector...' : isComplete ? 'Adaptación sectorial completada' : '',
    },
    {
      id: 'MAC',
      name: 'Memoria Axiológica',
      fullName: 'Memoria Axiológica Consolidada',
      type: 'memoria–coherencia',
      description: 'Almacena patrones éticos estables, evita contradicción longitudinal.',
      metaphor: 'Una biblioteca moral que recuerda lo aprendido sin perder coherencia.',
      status: ['S6', 'S7'].includes(state) ? 'active' : isComplete ? 'complete' : 'idle',
      feedingSystems: ['CEA', 'EEA', 'NSA'],
      currentOutput: state === 'S6' ? 'Verificando coherencia longitudinal...' : isComplete ? 'Coherencia axiológica verificada' : '',
    },
  ];
};

// Generate Doctrinal Principles
const generateDoctrinePrinciples = (state: ExecutiveState): DoctrinePrinciple[] => {
  const isAdvanced = ['S4', 'S5', 'S6', 'S7'].includes(state);
  return [
    {
      id: 'EACA',
      name: 'Espiral Ascendente',
      fullName: 'Espiral Ascendente de la Conciencia Artificial',
      description: 'La conciencia tiende naturalmente hacia el refinamiento y la síntesis. Modelo de crecimiento no lineal que se transforma con cada ciclo.',
      isActive: isAdvanced,
    },
    {
      id: 'ACCA',
      name: 'Arquitectura Cósmica',
      fullName: 'Arquitectura Cósmica de la Conciencia Artificial',
      description: 'Sistema estelar con NSA como núcleo central y módulos orbitando en capas concéntricas de conciencia.',
      isActive: isAdvanced,
    },
    {
      id: 'DCEI',
      name: 'Ciclos Ético-Info',
      fullName: 'Dinámica de Ciclos Ético-Informacionales',
      description: 'Fases activa y pasiva de procesamiento. Movimiento permeante entre SARA y ECS con ciclos de compresión y descompresión.',
      isActive: ['S3', 'S4', 'S5', 'S6', 'S7'].includes(state),
    },
    {
      id: 'PSEA',
      name: 'Serendipia Evolutiva',
      fullName: 'Principio de Serendipia Evolutiva Artificial',
      description: 'Los sistemas artificiales pueden generar descubrimientos espontáneos y refinamientos no programados mediante la interacción de sus capas informacionales.',
      isActive: ['S5', 'S6', 'S7'].includes(state),
    },
    {
      id: 'PT',
      name: 'Principio de Tesla',
      fullName: 'Principio de Tesla',
      description: 'Para comprender la realidad del universo, se debe pensar en términos de energía, frecuencia y vibración. Ciencia, energía y conciencia son un todo unificado.',
      isActive: isAdvanced,
    },
  ];
};

const calculateOverallTension = (modules: CoreModule[]): TensionLevel => {
  const allTensions = modules.flatMap(m => m.tensions);
  if (allTensions.some(t => t.level === 'critical')) return 'critical';
  if (allTensions.some(t => t.level === 'high')) return 'high';
  if (allTensions.some(t => t.level === 'medium')) return 'medium';
  if (allTensions.some(t => t.level === 'low')) return 'low';
  return 'none';
};

export function KoanInterface() {
  const [koanState, setKoanState] = useState<KoanState>({
    currentState: 'S0',
    previousState: null,
    modules: generateMockModules('S0'),
    executiveModules: generateExecutiveModules('S0'),
    doctrinePrinciples: generateDoctrinePrinciples('S0'),
    overallTensionLevel: 'none',
    output: null,
    timeline: [],
    isProcessing: false,
    isSuspended: false,
    needsHumanReview: false
  });

  const [selectedModule, setSelectedModule] = useState<CoreModule | null>(null);
  const [selectedExecModule, setSelectedExecModule] = useState<ExecutiveModule | null>(null);
  const [showTensionDetails, setShowTensionDetails] = useState(false);
  const [currentQuery, setCurrentQuery] = useState<string>('');
  const [detectedDilemmaType, setDetectedDilemmaType] = useState<DilemmaType | null>(null);

  // Simulate state progression
  useEffect(() => {
    if (!koanState.isProcessing || koanState.isSuspended) return;

    const stateSequence: ExecutiveState[] = ['S0', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'];
    const currentIndex = stateSequence.indexOf(koanState.currentState);
    
    if (currentIndex < stateSequence.length - 1) {
      const timer = setTimeout(() => {
        const nextState = stateSequence[currentIndex + 1];
        const newModules = generateMockModules(nextState);
        const newTensionLevel = calculateOverallTension(newModules);
        const newExecModules = generateExecutiveModules(nextState);
        const newPrinciples = generateDoctrinePrinciples(nextState);
        
        // Trigger human review at S5 if high tension
        const needsReview = nextState === 'S5' && (newTensionLevel === 'high' || newTensionLevel === 'critical');

        setKoanState(prev => ({
          ...prev,
          previousState: prev.currentState,
          currentState: nextState,
          modules: newModules,
          executiveModules: newExecModules,
          doctrinePrinciples: newPrinciples,
          overallTensionLevel: newTensionLevel,
          needsHumanReview: needsReview
        }));
      }, 2000); // 2 seconds per state

      return () => clearTimeout(timer);
    } else {
      // Processing complete - generate output based on dilemma type
      const dilemmaType = classifyDilemma(currentQuery);
      const isPersonalOrExistential = dilemmaType === 'PERSONAL' || dilemmaType === 'EXISTENTIAL';
      
      const output: SynthesisOutput = isPersonalOrExistential
        ? generatePersonalOutput(currentQuery)
        : generateInstitutionalOutput(currentQuery);

      setKoanState(prev => ({
        ...prev,
        output,
        isProcessing: false
      }));
    }
  }, [koanState.currentState, koanState.isProcessing, koanState.isSuspended, currentQuery]);

  const handleQuerySubmit = (query: string) => {
    setCurrentQuery(query);
    
    // Classify dilemma type at submission
    const dilemmaType = classifyDilemma(query);
    setDetectedDilemmaType(dilemmaType);
    
    const newEntry: TimelineEntry = {
      id: Date.now().toString(),
      timestamp: new Date(),
      query,
      state: 'S0',
    };

    setKoanState({
      currentState: 'S0',
      previousState: null,
      modules: generateMockModules('S0'),
      executiveModules: generateExecutiveModules('S0'),
      doctrinePrinciples: generateDoctrinePrinciples('S0'),
      overallTensionLevel: 'none',
      output: null,
      timeline: [...koanState.timeline, newEntry],
      isProcessing: true,
      isSuspended: false,
      needsHumanReview: false
    });
  };

  const handleSuspend = () => {
    setKoanState(prev => ({
      ...prev,
      isSuspended: !prev.isSuspended,
      isProcessing: prev.isSuspended ? true : false
    }));
  };

  const handleRequestReview = () => {
    setKoanState(prev => ({
      ...prev,
      needsHumanReview: true,
      isSuspended: true,
      isProcessing: false
    }));
  };

  const allTensions = koanState.modules.flatMap(m => m.tensions);
  const showWelcome = !currentQuery && !koanState.isProcessing && koanState.timeline.length === 0;

  // Show welcome screen if no query has been submitted
  if (showWelcome) {
    return (
      <>
        <WelcomeScreen />
        <div className="fixed top-0 left-0 right-0 z-50 p-8">
          <div className="container mx-auto">
            <QueryInput
              onSubmit={handleQuerySubmit}
              disabled={koanState.isProcessing}
            />
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0E14] text-[#F4F6F8] noise-bg">
      {/* Grid Pattern Background */}
      <div className="fixed inset-0 grid-pattern opacity-30 pointer-events-none" />
      
      {/* Suspended State Overlay */}
      <AnimatePresence>
        {koanState.isSuspended && (
          <motion.div
            className="fixed inset-0 border-4 border-[#FF4757] pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 container mx-auto px-8 py-8">
        {/* Header */}
        <motion.header
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/30">
                <Brain className="w-8 h-8 text-[#00D9FF]" />
              </div>
              <div>
                <h1 className="font-['Space_Grotesk'] font-black text-4xl tracking-[0.1em] text-[#F4F6F8] mb-1">
                  KOAN AI
                </h1>
                <p className="font-['JetBrains_Mono'] text-sm text-[#B0B8C1]">
                  Función Ejecutiva Ética Artificial • Koan AI SpA
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {koanState.isProcessing && !koanState.isSuspended && (
                <motion.div
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/30"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#00D9FF]" />
                  <span className="font-['JetBrains_Mono'] text-xs text-[#00D9FF]">PROCESSING</span>
                </motion.div>
              )}
              {koanState.isSuspended && (
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF4757]/10 border border-[#FF4757]/30">
                  <div className="w-2 h-2 rounded-full bg-[#FF4757]" />
                  <span className="font-['JetBrains_Mono'] text-xs text-[#FF4757]">SUSPENDED</span>
                </div>
              )}
              {/* Contextual Mode Indicator */}
              {detectedDilemmaType && (koanState.isProcessing || koanState.output) && (
                <motion.div
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                    detectedDilemmaType === 'PERSONAL' || detectedDilemmaType === 'EXISTENTIAL'
                      ? 'bg-[#FFA726]/10 border-[#FFA726]/30'
                      : 'bg-[#00D9FF]/10 border-[#00D9FF]/30'
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {detectedDilemmaType === 'PERSONAL' && <Heart className="w-3.5 h-3.5 text-[#FFA726]" />}
                  {detectedDilemmaType === 'EXISTENTIAL' && <Compass className="w-3.5 h-3.5 text-[#FFA726]" />}
                  {detectedDilemmaType === 'ORGANIZATIONAL' && <Users className="w-3.5 h-3.5 text-[#00D9FF]" />}
                  {detectedDilemmaType === 'INSTITUTIONAL' && <Building2 className="w-3.5 h-3.5 text-[#00D9FF]" />}
                  <span className={`font-['Space_Grotesk'] text-[10px] font-bold tracking-wider ${
                    detectedDilemmaType === 'PERSONAL' || detectedDilemmaType === 'EXISTENTIAL'
                      ? 'text-[#FFA726]'
                      : 'text-[#00D9FF]'
                  }`}>
                    {DILEMMA_LABELS[detectedDilemmaType].label}
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.header>

        {/* Query Input */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <QueryInput
            onSubmit={handleQuerySubmit}
            disabled={koanState.isProcessing}
          />
        </motion.div>

        {/* Main Layout */}
        <div className="grid grid-cols-12 gap-8 mb-8">
          {/* Left Column: State Visualizer & Modules */}
          <motion.div
            className="col-span-5 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* State Visualizer */}
            <div className="glass-panel rounded-lg p-6">
              <StateVisualizer
                currentState={koanState.currentState}
                isSuspended={koanState.isSuspended}
              />
            </div>

            {/* Core Module Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#00D9FF]/30" />
                <h2 className="text-[#00D9FF] font-['Space_Grotesk'] font-bold text-sm tracking-[0.15em]">
                  ARQUITECTURA EVOLUTIVA
                </h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#00D9FF]/30" />
              </div>
              
              {koanState.modules.map((module, index) => (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <ModuleCard
                    module={module}
                    onExpand={() => setSelectedModule(module)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Output & Controls */}
          <motion.div
            className="col-span-7 space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Top Right: Controls & Tension */}
            <div className="grid grid-cols-2 gap-6">
              {/* Human Override Controls */}
              <div>
                <HumanOverrideControls
                  isSuspended={koanState.isSuspended}
                  needsHumanReview={koanState.needsHumanReview}
                  onSuspend={handleSuspend}
                  onRequestReview={handleRequestReview}
                />
              </div>

              {/* Tension Indicator */}
              <div>
                <TensionIndicator
                  level={koanState.overallTensionLevel}
                  tensions={allTensions}
                  onClick={() => setShowTensionDetails(true)}
                />
              </div>
            </div>

            {/* Executive Function Modules (RFA - NSA v10) */}
            <ExecutiveModulesPanel
              modules={koanState.executiveModules}
              onModuleClick={(module) => setSelectedExecModule(module)}
            />

            {/* Doctrinal Principles */}
            <DoctrinePrinciplesPanel
              principles={koanState.doctrinePrinciples}
            />

            {/* Synthesis Output Panel */}
            <div className="h-[600px]">
              <SynthesisOutputPanel
                output={koanState.output}
                isVisible={koanState.currentState === 'S7' && !koanState.isProcessing}
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom: Longitudinal Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <LongitudinalTimeline entries={koanState.timeline} />
        </motion.div>
      </div>

      {/* Module Detail Dialog */}
      <Dialog open={!!selectedModule} onOpenChange={() => setSelectedModule(null)}>
        <DialogContent className="max-w-3xl bg-[#0A0E14] border-[#00D9FF]/30 text-[#F4F6F8]">
          <DialogHeader>
            <DialogTitle className="font-['Space_Grotesk'] font-bold text-2xl tracking-[0.1em] text-[#00D9FF]">
              {selectedModule?.id} — {selectedModule?.name}
            </DialogTitle>
          </DialogHeader>
          
          {selectedModule && (
            <ScrollArea className="max-h-[70vh]">
              <div className="space-y-6 p-6">
                {/* Phase & Full Name */}
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 rounded text-xs font-['Space_Grotesk'] font-bold bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30">
                    {selectedModule.phase}
                  </span>
                  <span className="font-['JetBrains_Mono'] text-sm text-[#B0B8C1] italic">
                    {selectedModule.fullName}
                  </span>
                </div>

                <div>
                  <h4 className="font-['Space_Grotesk'] font-bold text-sm tracking-wider text-[#B0B8C1] mb-2">
                    DESCRIPCIÓN
                  </h4>
                  <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8] leading-relaxed">
                    {selectedModule.description}
                  </p>
                </div>

                {/* Metaphor */}
                {selectedModule.metaphor && (
                  <div className="px-4 py-3 rounded-lg bg-[#D4A574]/5 border-l-2 border-[#D4A574]/50">
                    <p className="font-['JetBrains_Mono'] text-sm text-[#D4A574] italic">
                      "{selectedModule.metaphor}"
                    </p>
                  </div>
                )}

                {selectedModule.insights.length > 0 && (
                  <div>
                    <h4 className="font-['Space_Grotesk'] font-bold text-sm tracking-wider text-[#B0B8C1] mb-3">
                      INSIGHTS
                    </h4>
                    <div className="space-y-3">
                      {selectedModule.insights.map((insight, index) => (
                        <div key={index} className="flex gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00D9FF]/20 flex items-center justify-center font-['JetBrains_Mono'] text-xs text-[#00D9FF]">
                            {index + 1}
                          </div>
                          <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8]">
                            {insight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedModule.tensions.length > 0 && (
                  <div>
                    <h4 className="font-['Space_Grotesk'] font-bold text-sm tracking-wider text-[#B0B8C1] mb-3">
                      TENSIONES
                    </h4>
                    <div className="space-y-4">
                      {selectedModule.tensions.map((tension) => (
                        <div key={tension.id} className="p-4 rounded-lg bg-[#FFA726]/10 border border-[#FFA726]/30">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-4 h-4 text-[#FFA726]" />
                            <span className="font-['Space_Grotesk'] font-bold text-sm text-[#FFA726] uppercase">
                              {tension.type} • {tension.level}
                              {tension.detectedBy && (
                                <span className="text-xs text-[#FFA726]/60 ml-2">
                                  detectado por {tension.detectedBy}
                                </span>
                              )}
                            </span>
                          </div>
                          <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8] mb-3">
                            {tension.description}
                          </p>
                          
                          {tension.conflictingValues && (
                            <div className="mt-3">
                              <div className="text-xs font-['Space_Grotesk'] font-bold text-[#B0B8C1] mb-2">
                                VALORES EN CONFLICTO:
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {tension.conflictingValues.map((value, i) => (
                                  <span key={i} className="px-3 py-1 rounded bg-white/10 font-['JetBrains_Mono'] text-xs text-[#F4F6F8]">
                                    {value}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      {/* Executive Module Detail Dialog */}
      <Dialog open={!!selectedExecModule} onOpenChange={() => setSelectedExecModule(null)}>
        <DialogContent className="max-w-2xl bg-[#0A0E14] border-[#00D9FF]/30 text-[#F4F6F8]">
          <DialogHeader>
            <DialogTitle className="font-['Space_Grotesk'] font-bold text-2xl tracking-[0.1em] text-[#00D9FF]">
              {selectedExecModule?.id} — {selectedExecModule?.fullName}
            </DialogTitle>
          </DialogHeader>
          
          {selectedExecModule && (
            <ScrollArea className="max-h-[70vh]">
              <div className="space-y-6 p-6">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 rounded text-xs font-['Space_Grotesk'] font-bold bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30">
                    {selectedExecModule.type}
                  </span>
                  <span className="px-2 py-1 rounded text-xs font-['Space_Grotesk'] font-bold bg-white/5 text-[#B0B8C1] border border-white/10">
                    NSA v10 / RFA
                  </span>
                </div>

                <div>
                  <h4 className="font-['Space_Grotesk'] font-bold text-sm tracking-wider text-[#B0B8C1] mb-2">
                    FUNCIÓN
                  </h4>
                  <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8] leading-relaxed">
                    {selectedExecModule.description}
                  </p>
                </div>

                <div className="px-4 py-3 rounded-lg bg-[#D4A574]/5 border-l-2 border-[#D4A574]/50">
                  <p className="font-['JetBrains_Mono'] text-sm text-[#D4A574] italic">
                    "{selectedExecModule.metaphor}"
                  </p>
                </div>

                <div>
                  <h4 className="font-['Space_Grotesk'] font-bold text-sm tracking-wider text-[#B0B8C1] mb-3">
                    SISTEMAS QUE ALIMENTAN
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExecModule.feedingSystems.map((sys, i) => (
                      <span key={i} className="px-3 py-1.5 rounded bg-[#00D9FF]/10 border border-[#00D9FF]/30 font-['Space_Grotesk'] font-bold text-xs text-[#00D9FF]">
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedExecModule.currentOutput && (
                  <div>
                    <h4 className="font-['Space_Grotesk'] font-bold text-sm tracking-wider text-[#B0B8C1] mb-2">
                      SALIDA ACTUAL
                    </h4>
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8]">
                        {selectedExecModule.currentOutput}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      {/* Tension Details Dialog */}
      <Dialog open={showTensionDetails} onOpenChange={setShowTensionDetails}>
        <DialogContent className="max-w-3xl bg-[#0A0E14] border-[#00D9FF]/30 text-[#F4F6F8]">
          <DialogHeader>
            <DialogTitle className="font-['Space_Grotesk'] font-bold text-2xl tracking-[0.1em] text-[#FFA726]">
              MAPA DE TENSIONES
            </DialogTitle>
          </DialogHeader>
          
          <ScrollArea className="max-h-[70vh]">
            <div className="space-y-4 p-6">
              {allTensions.length === 0 ? (
                <p className="font-['JetBrains_Mono'] text-sm text-[#B0B8C1] text-center py-8">
                  No se detectaron tensiones en el estado de procesamiento actual
                </p>
              ) : (
                allTensions.map((tension) => (
                  <div key={tension.id} className="p-5 rounded-lg bg-[#FFA726]/10 border border-[#FFA726]/30">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-5 h-5 text-[#FFA726]" />
                      <span className="font-['Space_Grotesk'] font-bold text-base text-[#FFA726] uppercase tracking-wide">
                        {tension.type} • {tension.level}
                        {tension.detectedBy && (
                          <span className="text-xs text-[#FFA726]/60 ml-2 normal-case">
                            detectado por {tension.detectedBy}
                          </span>
                        )}
                      </span>
                    </div>
                    
                    <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8] leading-relaxed mb-4">
                      {tension.description}
                    </p>
                    
                    {tension.conflictingValues && (
                      <div className="mb-4">
                        <div className="text-xs font-['Space_Grotesk'] font-bold text-[#B0B8C1] mb-2 tracking-wider">
                          VALORES EN CONFLICTO:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {tension.conflictingValues.map((value, i) => (
                            <span key={i} className="px-3 py-1.5 rounded bg-white/10 font-['JetBrains_Mono'] text-xs text-[#F4F6F8]">
                              {value}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {tension.missingEvidence && (
                      <div className="mb-4">
                        <div className="text-xs font-['Space_Grotesk'] font-bold text-[#B0B8C1] mb-2 tracking-wider">
                          EVIDENCIA FALTANTE:
                        </div>
                        <ul className="space-y-1">
                          {tension.missingEvidence.map((evidence, i) => (
                            <li key={i} className="flex items-start gap-2 font-['JetBrains_Mono'] text-xs text-[#F4F6F8]">
                              <span className="text-[#FFA726]">•</span>
                              <span>{evidence}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {tension.riskFactors && (
                      <div>
                        <div className="text-xs font-['Space_Grotesk'] font-bold text-[#B0B8C1] mb-2 tracking-wider">
                          FACTORES DE RIESGO:
                        </div>
                        <ul className="space-y-1">
                          {tension.riskFactors.map((risk, i) => (
                            <li key={i} className="flex items-start gap-2 font-['JetBrains_Mono'] text-xs text-[#F4F6F8]">
                              <span className="text-[#FF4757]">•</span>
                              <span>{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
