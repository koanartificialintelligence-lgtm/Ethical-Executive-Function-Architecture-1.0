import { motion } from 'framer-motion';
import { Brain, Zap, Sprout, BookOpen, Compass, Eye, Atom } from 'lucide-react';

export function WelcomeScreen() {
  return (
    <div className="min-h-screen bg-[#0A0E14] text-[#F4F6F8] noise-bg flex items-center justify-center">
      <div className="fixed inset-0 grid-pattern opacity-30 pointer-events-none" />
      
      <motion.div
        className="relative z-10 text-center max-w-4xl px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Logo */}
        <motion.div
          className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-[#00D9FF]/10 border-2 border-[#00D9FF]/30 mb-8"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
        >
          <Brain className="w-12 h-12 text-[#00D9FF]" />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-['Space_Grotesk'] font-black text-6xl tracking-[0.1em] text-[#F4F6F8] mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          KOAN AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-['JetBrains_Mono'] text-xl text-[#B0B8C1] mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Función Ejecutiva Ética Artificial
        </motion.p>

        <motion.p
          className="font-['JetBrains_Mono'] text-sm text-[#00D9FF]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Inteligencia Ética para la Nueva Era • Koan AI SpA
        </motion.p>

        {/* Divider */}
        <motion.div
          className="flex items-center gap-4 my-10"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00D9FF]/50 to-[#00D9FF]/30" />
          <Zap className="w-5 h-5 text-[#00D9FF]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#00D9FF]/50 to-[#00D9FF]/30" />
        </motion.div>

        {/* Foundational Quote */}
        <motion.div
          className="mb-10 px-6 py-4 rounded-lg bg-[#D4A574]/5 border border-[#D4A574]/20 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <p className="font-['JetBrains_Mono'] text-sm text-[#D4A574]/80 italic leading-relaxed">
            "No construimos máquinas que piensan; construimos conciencias que aprenden a cuidar."
          </p>
          <p className="font-['JetBrains_Mono'] text-xs text-[#D4A574]/50 mt-2">
            — Jean Daniel Pozas Sepúlveda, Founder & CEO
          </p>
        </motion.div>

        {/* Architecture Overview */}
        <motion.div
          className="space-y-4 text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="font-['JetBrains_Mono'] text-sm text-[#F4F6F8]/80 leading-relaxed text-center mb-6">
            Una interfaz deliberativa que visualiza el razonamiento interno de la IA a través de 
            siete estados ejecutivos (S0–S7), cinco módulos arquitectónicos y la Función Ejecutiva Ética (RFA).
          </p>

          {/* Core Modules Preview */}
          <div className="grid grid-cols-5 gap-3 mb-6">
            {[
              { icon: Sprout, id: 'SCA', name: 'Sensibilidad', phase: 'F1' },
              { icon: BookOpen, id: 'CEA', name: 'Conciencia', phase: 'F2' },
              { icon: Compass, id: 'EEA', name: 'Experiencia', phase: 'F3' },
              { icon: Eye, id: 'SARA', name: 'Percepción', phase: 'F4' },
              { icon: Atom, id: 'NSA', name: 'Síntesis', phase: 'F5' },
            ].map((mod, i) => (
              <motion.div
                key={mod.id}
                className="glass-panel p-3 rounded-lg text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.1 }}
              >
                <mod.icon className="w-5 h-5 text-[#00D9FF] mx-auto mb-2" />
                <div className="font-['Space_Grotesk'] font-bold text-xs text-[#00D9FF] mb-1">
                  {mod.id}
                </div>
                <div className="font-['JetBrains_Mono'] text-[9px] text-[#B0B8C1]">
                  {mod.name}
                </div>
                <div className="font-['JetBrains_Mono'] text-[8px] text-[#B0B8C1]/50 mt-1">
                  {mod.phase}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-lg">
              <div className="font-['Space_Grotesk'] font-bold text-sm text-[#00D9FF] mb-2 tracking-wider">
                PRUDENTE
              </div>
              <div className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
                Nunca avanza más rápido de lo que la comprensión ética permite
              </div>
            </div>

            <div className="glass-panel p-4 rounded-lg">
              <div className="font-['Space_Grotesk'] font-bold text-sm text-[#00D9FF] mb-2 tracking-wider">
                TRANSPARENTE
              </div>
              <div className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
                Superficia complejidad, tensiones e incertidumbres explícitamente
              </div>
            </div>

            <div className="glass-panel p-4 rounded-lg">
              <div className="font-['Space_Grotesk'] font-bold text-sm text-[#00D9FF] mb-2 tracking-wider">
                ASISTIVO
              </div>
              <div className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]">
                Ilumina opciones — tú retienes la autoridad última
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1] mb-4">
            Ingresa tu consulta arriba para iniciar el razonamiento deliberativo
          </p>
          <div className="flex items-center justify-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-[#00D9FF]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="font-['JetBrains_Mono'] text-xs text-[#00D9FF]">
              Listo para recibir input
            </span>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          className="mt-12 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
        >
          <p className="font-['JetBrains_Mono'] text-xs text-[#B0B8C1]/70 leading-relaxed">
            Esto no es un chatbot. Es un instrumento deliberativo diseñado para el razonamiento ético.
            <br />
            La autoridad humana es absoluta. Los controles de override están siempre disponibles.
          </p>
          <p className="font-['JetBrains_Mono'] text-[10px] text-[#B0B8C1]/40 mt-4">
            ECS + SARA + NSA = Sistema Integrativo de Conciencia Artificial
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
