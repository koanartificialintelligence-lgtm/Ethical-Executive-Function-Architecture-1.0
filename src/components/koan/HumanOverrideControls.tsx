import { motion } from 'framer-motion';
import { Pause, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HumanOverrideControlsProps {
  isSuspended: boolean;
  needsHumanReview: boolean;
  onSuspend: () => void;
  onRequestReview: () => void;
  disabled?: boolean;
}

export function HumanOverrideControls({
  isSuspended,
  needsHumanReview,
  onSuspend,
  onRequestReview,
  disabled = false
}: HumanOverrideControlsProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Suspend Button */}
      <motion.button
        onClick={onSuspend}
        disabled={disabled}
        className={cn(
          "glass-panel rounded-lg p-4 flex items-center gap-4 group relative overflow-hidden",
          "border-2 transition-all duration-300",
          isSuspended 
            ? "border-[#FF4757] bg-[#FF4757]/20" 
            : "border-[#FF4757]/30 hover:border-[#FF4757] hover:bg-[#FF4757]/10",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        whileHover={!disabled ? { scale: 1.02 } : {}}
        whileTap={!disabled ? { scale: 0.98 } : {}}
      >
        {/* Animated background */}
        {isSuspended && (
          <motion.div
            className="absolute inset-0 bg-[#FF4757]/20"
            animate={{
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        <div className="relative z-10 flex items-center gap-4 w-full">
          <div className={cn(
            "p-3 rounded-lg",
            isSuspended ? "bg-[#FF4757]/30" : "bg-[#FF4757]/20"
          )}>
            <Pause className="w-6 h-6 text-[#FF4757]" />
          </div>
          
          <div className="flex-1 text-left">
            <div className="font-['Space_Grotesk'] font-bold text-sm tracking-[0.1em] text-[#FF4757] mb-1">
              {isSuspended ? 'SUSPENDIDO' : 'SUSPENDER (SX)'}
            </div>
            <div className="font-['JetBrains_Mono'] text-xs text-[#F4F6F8]/70">
              {isSuspended ? 'Procesamiento detenido' : 'Detener procesamiento inmediatamente'}
            </div>
          </div>

          {isSuspended && (
            <motion.div
              className="w-3 h-3 rounded-full bg-[#FF4757]"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.5, 1],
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

      {/* Human Review Button */}
      <motion.button
        onClick={onRequestReview}
        disabled={disabled}
        className={cn(
          "glass-panel rounded-lg p-4 flex items-center gap-4 group relative overflow-hidden",
          "border-2 transition-all duration-300",
          needsHumanReview
            ? "border-[#FFA726] bg-[#FFA726]/20"
            : "border-[#FFA726]/30 hover:border-[#FFA726] hover:bg-[#FFA726]/10",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        whileHover={!disabled ? { scale: 1.02 } : {}}
        whileTap={!disabled ? { scale: 0.98 } : {}}
      >
        {/* Animated background */}
        {needsHumanReview && (
          <motion.div
            className="absolute inset-0 bg-[#FFA726]/20"
            animate={{
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}

        <div className="relative z-10 flex items-center gap-4 w-full">
          <div className={cn(
            "p-3 rounded-lg",
            needsHumanReview ? "bg-[#FFA726]/30" : "bg-[#FFA726]/20"
          )}>
            <AlertCircle className="w-6 h-6 text-[#FFA726]" />
          </div>
          
          <div className="flex-1 text-left">
            <div className="font-['Space_Grotesk'] font-bold text-sm tracking-[0.1em] text-[#FFA726] mb-1">
              {needsHumanReview ? 'REVISIÓN REQUERIDA' : 'SOLICITAR REVISIÓN (SH)'}
            </div>
            <div className="font-['JetBrains_Mono'] text-xs text-[#F4F6F8]/70">
              {needsHumanReview ? 'Decisión de alto impacto detectada' : 'Activar supervisión humana'}
            </div>
          </div>

          {needsHumanReview && (
            <motion.div
              className="w-3 h-3 rounded-full bg-[#FFA726]"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.5, 1],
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

      {/* Info Text */}
      <div className="px-2 py-3 border-t border-white/10">
        <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1] leading-relaxed">
          Estos controles están siempre disponibles y nunca se desactivan. La autoridad humana es absoluta.
        </p>
      </div>
    </div>
  );
}
