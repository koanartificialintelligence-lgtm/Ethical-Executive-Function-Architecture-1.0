import { DoctrinePrinciple } from '@/types/koan';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Orbit, Globe, RefreshCw, Sparkles, Zap } from 'lucide-react';

interface DoctrinePrinciplesPanelProps {
  principles: DoctrinePrinciple[];
}

const PRINCIPLE_ICONS: Record<string, React.ElementType> = {
  EACA: Orbit,
  ACCA: Globe,
  DCEI: RefreshCw,
  PSEA: Sparkles,
  PT: Zap,
};

export function DoctrinePrinciplesPanel({ principles }: DoctrinePrinciplesPanelProps) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="flex items-center gap-2 mb-3">
        <Orbit className="w-3.5 h-3.5 text-[#D4A574]" />
        <h3 className="font-['Space_Grotesk'] font-bold text-[10px] tracking-[0.15em] text-[#D4A574]">
          PRINCIPIOS DOCTRINALES
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {principles.map((principle, index) => {
          const Icon = PRINCIPLE_ICONS[principle.id] || Sparkles;

          return (
            <motion.div
              key={principle.id}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-left group relative",
                principle.isActive
                  ? "border-[#D4A574]/40 bg-[#D4A574]/5"
                  : "border-white/10 opacity-50"
              )}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              title={`${principle.fullName}: ${principle.description}`}
            >
              <Icon className={cn(
                "w-3 h-3",
                principle.isActive ? "text-[#D4A574]" : "text-[#B0B8C1]"
              )} />
              <span className={cn(
                "font-['Space_Grotesk'] font-bold text-[9px] tracking-wider",
                principle.isActive ? "text-[#D4A574]" : "text-[#B0B8C1]"
              )}>
                {principle.id}
              </span>

              {principle.isActive && (
                <motion.div
                  className="w-1 h-1 rounded-full bg-[#D4A574]"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
