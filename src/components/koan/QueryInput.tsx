import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface QueryInputProps {
  onSubmit: (query: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function QueryInput({ onSubmit, disabled = false, placeholder = "Ingresa tu dilema ético o consulta..." }: QueryInputProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !disabled) {
      onSubmit(query.trim());
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#00D9FF]/30" />
        <h3 className="font-['Space_Grotesk'] font-bold text-sm tracking-[0.15em] text-[#00D9FF]">
          ENTRADA DE CONSULTA
        </h3>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#00D9FF]/30" />
      </div>

      <div className="relative">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          className={cn(
            "w-full min-h-[120px] px-4 py-3 rounded-lg",
            "bg-black/30 border border-white/10",
            "font-['JetBrains_Mono'] text-sm text-[#F4F6F8] placeholder:text-[#B0B8C1]/50",
            "focus:outline-none focus:border-[#00D9FF]/50 focus:bg-black/40",
            "resize-none transition-all",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          rows={4}
        />

        <div className="flex items-center justify-between mt-4">
          <div className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
            {query.length} characters
          </div>

          <motion.button
            type="submit"
            disabled={!query.trim() || disabled}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-lg",
              "border-2 border-[#00D9FF]/30",
              "font-['Space_Grotesk'] font-bold text-sm tracking-[0.1em]",
              "transition-all duration-300",
              query.trim() && !disabled
                ? "bg-[#00D9FF]/10 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/20 hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]"
                : "bg-transparent border-white/10 text-[#B0B8C1] cursor-not-allowed opacity-50"
            )}
            whileHover={query.trim() && !disabled ? { scale: 1.05 } : {}}
            whileTap={query.trim() && !disabled ? { scale: 0.95 } : {}}
          >
            <Send className="w-4 h-4" />
            <span>ENVIAR CONSULTA</span>
          </motion.button>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1] leading-relaxed">
          Describe el dilema ético, decisión o situación que requiere razonamiento deliberativo. 
          KOAN AI procesará tu consulta a través de todos los estados ejecutivos.
        </p>
      </div>
    </form>
  );
}
