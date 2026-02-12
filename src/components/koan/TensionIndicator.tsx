import { TensionLevel, Tension } from '@/types/koan';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { AlertTriangle, AlertOctagon, Info } from 'lucide-react';

interface TensionIndicatorProps {
  level: TensionLevel;
  tensions: Tension[];
  onClick?: () => void;
}

const TENSION_CONFIG = {
  none: {
    color: '#B0B8C1',
    label: 'SIN TENSIONES',
    icon: Info,
    glowColor: 'rgba(176, 184, 193, 0)',
  },
  low: {
    color: '#00D9FF',
    label: 'TENSIÓN BAJA',
    icon: Info,
    glowColor: 'rgba(0, 217, 255, 0.2)',
  },
  medium: {
    color: '#FFA726',
    label: 'TENSIÓN MODERADA',
    icon: AlertTriangle,
    glowColor: 'rgba(255, 167, 38, 0.3)',
  },
  high: {
    color: '#FFA726',
    label: 'TENSIÓN ALTA',
    icon: AlertTriangle,
    glowColor: 'rgba(255, 167, 38, 0.4)',
  },
  critical: {
    color: '#FF4757',
    label: 'TENSIÓN CRÍTICA',
    icon: AlertOctagon,
    glowColor: 'rgba(255, 71, 87, 0.5)',
  },
};

export function TensionIndicator({ level, tensions, onClick }: TensionIndicatorProps) {
  const config = TENSION_CONFIG[level];
  const Icon = config.icon;
  const hasTensions = level !== 'none';

  return (
    <motion.button
      onClick={onClick}
      disabled={!hasTensions}
      className={cn(
        "glass-panel rounded-lg p-6 w-full text-left relative overflow-hidden",
        hasTensions && "cursor-pointer hover:border-opacity-70 transition-all",
        !hasTensions && "opacity-60"
      )}
      style={{
        borderColor: config.color,
      }}
      initial={false}
      animate={{
        scale: hasTensions && (level === 'high' || level === 'critical') ? [1, 1.02, 1] : 1,
      }}
      transition={{
        duration: 1.5,
        repeat: hasTensions && (level === 'high' || level === 'critical') ? Infinity : 0,
        ease: "easeInOut"
      }}
    >
      {/* Animated background glow */}
      {hasTensions && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, ${config.glowColor}, transparent 70%)`,
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              className="p-2 rounded-lg"
              style={{
                backgroundColor: `${config.color}20`,
              }}
              animate={hasTensions ? {
                scale: [1, 1.1, 1],
              } : {}}
              transition={{
                duration: 1.5,
                repeat: hasTensions ? Infinity : 0,
                ease: "easeInOut"
              }}
            >
              <Icon 
                className="w-6 h-6"
                style={{ color: config.color }}
              />
            </motion.div>
            <div>
              <h3 
                className="font-['Space_Grotesk'] font-bold text-sm tracking-[0.15em] mb-1"
                style={{ color: config.color }}
              >
                {config.label}
              </h3>
              <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
                Monitor Ético & Epistémico (ITA)
              </p>
            </div>
          </div>
        </div>

        {/* Tension Count */}
        {hasTensions && (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-white/10">
              <span className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8]">
                Tensiones Activas
              </span>
              <span 
                className="font-['Space_Grotesk'] font-bold text-2xl"
                style={{ color: config.color }}
              >
                {tensions.length}
              </span>
            </div>

            {/* Tension Breakdown */}
            <div className="space-y-2">
              {['ethical', 'epistemic', 'risk'].map(type => {
                const count = tensions.filter(t => t.type === type).length;
                if (count === 0) return null;
                
                return (
                  <div
                    key={type}
                    className="flex items-center justify-between px-3 py-2 rounded bg-white/5"
                  >
                    <span className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1] uppercase">
                      {type}
                    </span>
                    <span 
                      className="font-['JetBrains_Mono'] text-sm font-bold"
                      style={{ color: config.color }}
                    >
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10">
              <span className="font-['JetBrains_Mono'] text-xs text-[#00D9FF]">
                Click para ver detalles →
              </span>
            </div>
          </div>
        )}

        {!hasTensions && (
          <div className="py-4">
            <p className="font-['JetBrains_Mono'] text-sm text-[#B0B8C1] text-center">
              No se detectaron tensiones éticas o epistémicas
            </p>
          </div>
        )}
      </div>
    </motion.button>
  );
}
