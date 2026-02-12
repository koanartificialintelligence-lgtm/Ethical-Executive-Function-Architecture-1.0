import { ExecutiveState, StateInfo } from '@/types/koan';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const STATES: StateInfo[] = [
  { id: 'S0', name: 'S0: RECEPCIÓN', description: 'Recepción prudente y evaluación inicial del dilema' },
  { id: 'S1', name: 'S1: ANÁLISIS CONTEXTUAL', description: 'Integración de contexto y clasificación del dilema (SCA activo)' },
  { id: 'S2', name: 'S2: MARCO ÉTICO', description: 'Selección de marco de razonamiento ético (CEA + FCA activos)' },
  { id: 'S3', name: 'S3: PROCESAMIENTO MULTI-MÓDULO', description: 'Procesamiento paralelo: SCA, CEA, EEA, SARA, ITA, RSE' },
  { id: 'S4', name: 'S4: INTEGRACIÓN & SÍNTESIS', description: 'NSA integra salidas modulares. SSP adapta al sector' },
  { id: 'S5', name: 'S5: EVALUACIÓN DE RIESGO', description: 'Evaluación de riesgo y mitigación. ITA valida tensiones' },
  { id: 'S6', name: 'S6: VERIFICACIÓN COHERENCIA', description: 'MAC verifica coherencia axiológica longitudinal' },
  { id: 'S7', name: 'S7: GENERACIÓN DE SALIDA', description: 'Síntesis final, recomendación y respuesta estructurada' },
];

interface StateVisualizerProps {
  currentState: ExecutiveState;
  onStateClick?: (state: ExecutiveState) => void;
  isSuspended: boolean;
}

export function StateVisualizer({ currentState, onStateClick, isSuspended }: StateVisualizerProps) {
  const currentIndex = STATES.findIndex(s => s.id === currentState);
  
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#00D9FF]/30" />
        <h2 className="text-[#00D9FF] font-['Space_Grotesk'] font-bold text-sm tracking-[0.15em] uppercase">
          EXECUTIVE STATES
        </h2>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#00D9FF]/30" />
      </div>
      
      {STATES.map((state, index) => {
        const isActive = state.id === currentState;
        const isComplete = index < currentIndex;
        const isFuture = index > currentIndex;
        
        return (
          <motion.button
            key={state.id}
            onClick={() => onStateClick?.(state.id as ExecutiveState)}
            className={cn(
              "relative flex items-start gap-4 p-4 rounded-lg border transition-all",
              "hover:bg-white/5 group text-left",
              isActive && !isSuspended && "bg-[#00D9FF]/10 border-[#00D9FF]/50 shadow-[0_0_20px_rgba(0,217,255,0.3)]",
              isActive && isSuspended && "bg-[#FF4757]/10 border-[#FF4757]/50 shadow-[0_0_20px_rgba(255,71,87,0.3)]",
              isComplete && "border-[#00D9FF]/20",
              isFuture && "border-white/10 opacity-50"
            )}
            initial={false}
            animate={{
              scale: isActive ? 1.02 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            {/* State Number Circle */}
            <div className={cn(
              "flex-shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center font-['JetBrains_Mono'] font-bold text-sm relative",
              isActive && !isSuspended && "border-[#00D9FF] text-[#00D9FF]",
              isActive && isSuspended && "border-[#FF4757] text-[#FF4757]",
              isComplete && "border-[#00D9FF]/50 text-[#00D9FF]/70",
              isFuture && "border-white/20 text-white/40"
            )}>
              {state.id}
              
              {/* Pulse animation for active state */}
              {isActive && !isSuspended && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-[#00D9FF]"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.8, 0, 0.8],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
            </div>
            
            {/* State Info */}
            <div className="flex-1 min-w-0">
              <div className={cn(
                "font-['Space_Grotesk'] font-bold text-xs tracking-[0.1em] uppercase mb-1",
                isActive && !isSuspended && "text-[#00D9FF]",
                isActive && isSuspended && "text-[#FF4757]",
                isComplete && "text-[#00D9FF]/70",
                isFuture && "text-white/40"
              )}>
                {state.name}
              </div>
              <div className={cn(
                "font-['JetBrains_Mono'] text-xs leading-relaxed",
                isActive && "text-[#F4F6F8]",
                isComplete && "text-[#B0B8C1]",
                isFuture && "text-white/30"
              )}>
                {state.description}
              </div>
            </div>
            
            {/* Status Indicator */}
            <div className="flex-shrink-0 flex items-center gap-2">
              {isComplete && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-2 h-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_rgba(0,217,255,0.8)]"
                />
              )}
              {isActive && !isSuspended && (
                <motion.div
                  className="w-2 h-2 rounded-full bg-[#00D9FF]"
                  animate={{
                    opacity: [1, 0.3, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
