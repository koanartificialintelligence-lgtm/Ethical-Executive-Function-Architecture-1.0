import { ExecutiveModule } from '@/types/koan';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Cog, Triangle, Target, Network, Brain, CheckCircle2, Circle, Loader2 } from 'lucide-react';

interface ExecutiveModulesPanelProps {
  modules: ExecutiveModule[];
  onModuleClick?: (module: ExecutiveModule) => void;
}

const MODULE_ICONS: Record<string, React.ElementType> = {
  FCA: Cog,
  ITA: Triangle,
  RSE: Target,
  SSP: Network,
  MAC: Brain,
};

const MODULE_COLORS: Record<string, string> = {
  FCA: '#00D9FF',
  ITA: '#FFA726',
  RSE: '#B0B8C1',
  SSP: '#D4A574',
  MAC: '#00D9FF',
};

export function ExecutiveModulesPanel({ modules, onModuleClick }: ExecutiveModulesPanelProps) {
  return (
    <div className="glass-panel rounded-lg p-5">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#00D9FF]/30" />
        <h2 className="text-[#00D9FF] font-['Space_Grotesk'] font-bold text-xs tracking-[0.15em]">
          RFA — FUNCIÓN EJECUTIVA ÉTICA
        </h2>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#00D9FF]/30" />
      </div>

      <p className="font-['JetBrains_Mono'] text-[10px] text-[#B0B8C1]/70 mb-4 text-center">
        NSA v10 • La Corteza Prefrontal Artificial del Sistema Koan AI
      </p>

      {/* Modules Grid */}
      <div className="grid grid-cols-5 gap-2">
        {modules.map((module, index) => {
          const Icon = MODULE_ICONS[module.id] || Cog;
          const color = MODULE_COLORS[module.id] || '#00D9FF';

          return (
            <motion.button
              key={module.id}
              onClick={() => onModuleClick?.(module)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all text-center",
                "hover:bg-white/5 group relative",
                module.status === 'active' && "border-[#00D9FF]/50 bg-[#00D9FF]/5",
                module.status === 'complete' && "border-[#00D9FF]/30",
                module.status === 'idle' && "border-white/10 opacity-60",
                module.status === 'suspended' && "border-[#FF4757]/30 opacity-40"
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Icon */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center relative"
                style={{ backgroundColor: `${color}15`, border: `1px solid ${color}40` }}
              >
                <Icon className="w-4 h-4" style={{ color }} />

                {module.status === 'active' && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${color}` }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </div>

              {/* Label */}
              <span
                className="font-['Space_Grotesk'] font-bold text-[10px] tracking-wider"
                style={{ color }}
              >
                {module.id}
              </span>

              {/* Type */}
              <span className="font-['JetBrains_Mono'] text-[8px] text-[#B0B8C1] leading-tight">
                {module.type}
              </span>

              {/* Status dot */}
              <div className="flex items-center gap-1">
                {module.status === 'active' && (
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                {module.status === 'complete' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00D9FF]" />
                )}
                {module.status === 'idle' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#B0B8C1]/30" />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Active module detail */}
      {modules.some(m => m.status === 'active' || m.status === 'complete') && (
        <motion.div
          className="mt-3 pt-3 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {modules.filter(m => m.status === 'active').map(module => (
            <div key={module.id} className="flex items-start gap-2 mb-2">
              <div className="w-1 h-1 rounded-full bg-[#00D9FF] mt-1.5 flex-shrink-0" />
              <p className="font-['JetBrains_Mono'] text-[10px] text-[#B0B8C1] leading-relaxed">
                <span className="text-[#00D9FF] font-bold">{module.id}:</span>{' '}
                {module.currentOutput || module.metaphor}
              </p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
