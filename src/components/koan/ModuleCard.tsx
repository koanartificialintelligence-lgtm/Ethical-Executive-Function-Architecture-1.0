import { CoreModule as CoreModuleType } from '@/types/koan';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle2, Circle, Loader2, Sprout, BookOpen, Compass, Eye, Atom } from 'lucide-react';

interface ModuleCardProps {
  module: CoreModuleType;
  onExpand?: (moduleId: string) => void;
}

const MODULE_ICONS: Record<string, React.ElementType> = {
  SCA: Sprout,
  CEA: BookOpen,
  EEA: Compass,
  SARA: Eye,
  NSA: Atom,
};

const MODULE_COLORS = {
  SCA: { primary: '#00D9FF', secondary: 'rgba(0, 217, 255, 0.2)' },
  CEA: { primary: '#00D9FF', secondary: 'rgba(0, 217, 255, 0.2)' },
  EEA: { primary: '#00D9FF', secondary: 'rgba(0, 217, 255, 0.2)' },
  SARA: { primary: '#00D9FF', secondary: 'rgba(0, 217, 255, 0.2)' },
  NSA: { primary: '#00D9FF', secondary: 'rgba(0, 217, 255, 0.2)' },
};

export function ModuleCard({ module, onExpand }: ModuleCardProps) {
  const colors = MODULE_COLORS[module.id];
  const hasTensions = module.tensions.length > 0;
  const highTension = module.tensions.some(t => t.level === 'high' || t.level === 'critical');
  const Icon = MODULE_ICONS[module.id] || Atom;

  return (
    <motion.button
      onClick={() => onExpand?.(module.id)}
      className={cn(
        "glass-panel p-5 rounded-lg text-left w-full group relative overflow-hidden",
        "hover:border-[#00D9FF]/50 transition-all duration-300"
      )}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      {/* Background gradient effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at top right, ${colors.secondary}, transparent 60%)`
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#00D9FF]/10 flex-shrink-0 mt-0.5">
              <Icon className="w-4 h-4 text-[#00D9FF]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Space_Grotesk'] font-bold text-lg tracking-[0.1em] text-[#00D9FF]">
                  {module.id}
                </h3>
                <span className="font-['JetBrains_Mono'] text-[9px] text-[#B0B8C1]/60 px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                  {module.phase}
                </span>
              </div>
              <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
                {module.name}
              </p>
              {module.fullName && (
                <p className="font-['JetBrains_Mono'] text-[10px] text-[#B0B8C1]/50 italic mt-0.5">
                  {module.fullName}
                </p>
              )}
            </div>
          </div>
          
          {/* Status Icon */}
          <div className="flex-shrink-0">
            {module.status === 'active' && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 className="w-5 h-5 text-[#00D9FF]" />
              </motion.div>
            )}
            {module.status === 'complete' && (
              <CheckCircle2 className="w-5 h-5 text-[#00D9FF]" />
            )}
            {module.status === 'suspended' && (
              <AlertCircle className="w-5 h-5 text-[#FF4757]" />
            )}
            {module.status === 'idle' && (
              <Circle className="w-5 h-5 text-[#B0B8C1]" />
            )}
          </div>
        </div>

        {/* Description */}
        <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8]/80 mb-3 leading-relaxed">
          {module.description}
        </p>

        {/* Metaphor */}
        {module.metaphor && (
          <div className="mb-4 px-3 py-2 rounded bg-white/5 border-l-2 border-[#D4A574]/50">
            <p className="font-['JetBrains_Mono'] text-[10px] text-[#D4A574]/80 italic">
              "{module.metaphor}"
            </p>
          </div>
        )}

        {/* Insights */}
        {module.insights.length > 0 && (
          <div className="space-y-2 mb-4">
            {module.insights.slice(0, 2).map((insight, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-xs font-['JetBrains_Mono'] text-[#B0B8C1]"
              >
                <div className="w-1 h-1 rounded-full bg-[#00D9FF] mt-1.5 flex-shrink-0" />
                <span className="flex-1">{insight}</span>
              </div>
            ))}
            {module.insights.length > 2 && (
              <div className="text-xs font-['JetBrains_Mono'] text-[#00D9FF]/70 pl-3">
                +{module.insights.length - 2} more insights
              </div>
            )}
          </div>
        )}

        {/* Tensions Indicator */}
        {hasTensions && (
          <div className={cn(
            "flex items-center gap-2 px-3 py-2 rounded border",
            highTension ? "border-[#FF4757]/50 bg-[#FF4757]/10" : "border-[#FFA726]/50 bg-[#FFA726]/10"
          )}>
            <AlertCircle className={cn(
              "w-4 h-4",
              highTension ? "text-[#FF4757]" : "text-[#FFA726]"
            )} />
            <span className={cn(
              "text-xs font-['Space_Grotesk'] font-bold",
              highTension ? "text-[#FF4757]" : "text-[#FFA726]"
            )}>
              {module.tensions.length} {module.tensions.length === 1 ? 'TENSION' : 'TENSIONS'} DETECTED
            </span>
          </div>
        )}

        {/* Status Badge */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-['Space_Grotesk'] font-bold text-[#B0B8C1] tracking-wider">
              STATUS
            </span>
            <span className={cn(
              "text-xs font-['Space_Grotesk'] font-bold tracking-wider uppercase",
              module.status === 'active' && "text-[#00D9FF]",
              module.status === 'complete' && "text-[#00D9FF]",
              module.status === 'suspended' && "text-[#FF4757]",
              module.status === 'idle' && "text-[#B0B8C1]"
            )}>
              {module.status}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
