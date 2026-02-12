import { TimelineEntry } from '@/types/koan';
import { motion } from 'framer-motion';
import { Clock, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

interface LongitudinalTimelineProps {
  entries: TimelineEntry[];
  onEntryClick?: (entry: TimelineEntry) => void;
}

export function LongitudinalTimeline({ entries, onEntryClick }: LongitudinalTimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="glass-panel rounded-lg p-6 w-full">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-[#00D9FF]" />
          <h3 className="font-['Space_Grotesk'] font-bold text-sm tracking-[0.15em] text-[#00D9FF]">
            COHERENCIA LONGITUDINAL
          </h3>
        </div>
        <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
          Sin decisiones históricas registradas aún
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-lg p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-5 h-5 text-[#00D9FF]" />
        <h3 className="font-['Space_Grotesk'] font-bold text-sm tracking-[0.15em] text-[#00D9FF]">
          COHERENCIA LONGITUDINAL (MAC)
        </h3>
        <div className="h-px flex-1 bg-gradient-to-r from-[#00D9FF]/30 to-transparent" />
        <span className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D9FF]/50 via-[#00D9FF]/20 to-transparent" />

        {/* Timeline entries */}
        <div className="space-y-4">
          {entries.slice(-5).reverse().map((entry, index) => (
            <motion.button
              key={entry.id}
              onClick={() => onEntryClick?.(entry)}
              className="relative flex items-start gap-4 w-full text-left group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 4 }}
            >
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0">
                <motion.div
                  className="w-3 h-3 rounded-full bg-[#00D9FF] shadow-[0_0_8px_rgba(0,217,255,0.6)]"
                  animate={{
                    scale: index === 0 ? [1, 1.2, 1] : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: index === 0 ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Entry content */}
              <div className="flex-1 pb-4">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <div className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1] mb-1">
                      {format(entry.timestamp, 'MMM dd, yyyy • HH:mm:ss')}
                    </div>
                    <div className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8] line-clamp-2 group-hover:text-[#00D9FF] transition-colors">
                      {entry.query}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="font-['Space_Grotesk'] font-bold text-xs tracking-wider text-[#00D9FF]">
                      {entry.state}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#00D9FF] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {entry.output && (
                  <div className="mt-2 p-3 rounded-lg bg-white/5 border border-white/10">
                    <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1] line-clamp-2">
                      {entry.output.personalOutput
                        ? entry.output.personalOutput.humanAcknowledgment
                        : entry.output.synthesis
                      }
                    </p>
                    {(entry.output.dilemmaType === 'PERSONAL' || entry.output.dilemmaType === 'EXISTENTIAL') && (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-['Space_Grotesk'] font-bold bg-[#FFA726]/10 text-[#FFA726] border border-[#FFA726]/20">
                        {entry.output.dilemmaType === 'PERSONAL' ? '💛 PERSONAL' : '🧭 EXISTENCIAL'}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Show more indicator */}
        {entries.length > 5 && (
          <div className="mt-4 pt-4 border-t border-white/10 text-center">
            <span className="font-['JetBrains_Mono'] text-xs text-[#00D9FF]">
              +{entries.length - 5} older entries
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
