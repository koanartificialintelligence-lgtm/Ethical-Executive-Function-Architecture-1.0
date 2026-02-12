import { SynthesisOutput } from '@/types/koan';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Heart, Compass, Building2, Users } from 'lucide-react';

interface SynthesisOutputPanelProps {
  output: SynthesisOutput | null;
  isVisible: boolean;
}

const buildPersonalSections = (output: SynthesisOutput) => {
  const p = output.personalOutput;
  if (!p) return [];

  const optionsText = p.ethicalOptions
    .map((opt, i) => {
      const risksText = opt.humanRisks.map(r => `    ⚠ ${r}`).join('\n');
      return `  ${String.fromCharCode(65 + i)}. ${opt.description}\n\n  Riesgos humanos:\n${risksText}`;
    })
    .join('\n\n');

  const questionsText = p.guidingQuestions.map((q, i) => `  ${i + 1}. ${q}`).join('\n');
  const valuesText = p.valuesInTension.map(v => `  • ${v}`).join('\n');

  return [
    { title: '🤝 1. RECONOCIMIENTO HUMANO', content: p.humanAcknowledgment },
    { title: '💛 2. VALORES EN TENSIÓN', content: valuesText },
    { title: '🔀 3. OPCIONES ÉTICAS POSIBLES', content: optionsText },
    { title: '🪞 4. PREGUNTAS GUÍA PARA TU DECISIÓN', content: questionsText },
    { title: '🫂 5. NOTA DE LÍMITES Y CUIDADO', content: p.limitsAndCareNote },
  ];
};

const buildInstitutionalSections = (output: SynthesisOutput) => {
  const sections = [
    { title: '1. SÍNTESIS', content: output.synthesis },
    { title: '2. RECOMENDACIÓN', content: output.recommendation },
    { title: '3. RIESGOS & TENSIONES', content: output.risks.join('\n• ') },
    { title: '4. INCERTIDUMBRES', content: output.uncertainties.join('\n• ') },
    { title: '5. PUNTOS DE REVISIÓN HUMANA', content: output.humanReviewPoints.join('\n• ') },
    { title: '6. NOTA DE LÍMITES', content: output.limitsNote },
  ];

  // Add executive function trace if available
  if (output.executiveTrace) {
    const trace = output.executiveTrace;
    const traceContent = [
      `FCA (Adaptaciones): ${trace.fcaAdaptations.join('; ')}`,
      `ITA (Tensiones): ${trace.itaTensionsDetected.join('; ')}`,
      `RSE (Modulaciones): ${trace.rseModulations.join('; ')}`,
      `SSP (Sector): ${trace.sspSectorContext}`,
      `MAC (Coherencia): ${trace.macCoherenceCheck}`,
    ].join('\n\n');

    sections.push({ title: '7. TRAZA FUNCIÓN EJECUTIVA (RFA)', content: traceContent });
  }

  return sections;
};

export function SynthesisOutputPanel({ output, isVisible }: SynthesisOutputPanelProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentSection, setCurrentSection] = useState(0);

  const isPersonalMode = output?.dilemmaType === 'PERSONAL' || output?.dilemmaType === 'EXISTENTIAL';

  useEffect(() => {
    if (!output || !isVisible) {
      setDisplayedText('');
      setCurrentSection(0);
      return;
    }

    // Build sections based on dilemma type
    const sections = isPersonalMode && output.personalOutput
      ? buildPersonalSections(output)
      : buildInstitutionalSections(output);

    let text = '';
    let sectionIndex = 0;
    let charIndex = 0;

    const interval = setInterval(() => {
      if (sectionIndex >= sections.length) {
        clearInterval(interval);
        return;
      }

      const section = sections[sectionIndex];
      const fullText = `${section.title}\n\n${section.content}\n\n`;

      if (charIndex < fullText.length) {
        text += fullText[charIndex];
        setDisplayedText(text);
        charIndex++;
      } else {
        sectionIndex++;
        charIndex = 0;
        setCurrentSection(sectionIndex);
      }
    }, 20); // 20ms per character for smooth typing

    return () => clearInterval(interval);
  }, [output, isVisible]);

  if (!isVisible || !output) {
    return (
      <div className="glass-panel rounded-lg p-8 h-full flex items-center justify-center">
        <div className="text-center">
          <div className="font-['Space_Grotesk'] font-bold text-[#B0B8C1] tracking-[0.15em] mb-2">
            SALIDA DE SÍNTESIS
          </div>
          <p className="font-['JetBrains_Mono'] text-sm text-[#B0B8C1]/70">
            Esperando completar procesamiento...
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="glass-panel rounded-lg p-8 h-full overflow-hidden flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#00D9FF]/30">
        <div className={`h-px flex-1 bg-gradient-to-r from-transparent ${isPersonalMode ? 'to-[#FFA726]/30' : 'to-[#00D9FF]/30'}`} />
        
        {isPersonalMode ? (
          <div className="flex items-center gap-2">
            {output.dilemmaType === 'PERSONAL' ? (
              <Heart className="w-4 h-4 text-[#FFA726]" />
            ) : (
              <Compass className="w-4 h-4 text-[#FFA726]" />
            )}
            <h2 className="text-[#FFA726] font-['Space_Grotesk'] font-bold text-base tracking-[0.15em]">
              RESPUESTA CONTEXTUAL — {output.dilemmaType === 'PERSONAL' ? 'PERSONAL' : 'EXISTENCIAL'}
            </h2>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {output.dilemmaType === 'ORGANIZATIONAL' ? (
              <Users className="w-4 h-4 text-[#00D9FF]" />
            ) : (
              <Building2 className="w-4 h-4 text-[#00D9FF]" />
            )}
            <h2 className="text-[#00D9FF] font-['Space_Grotesk'] font-bold text-base tracking-[0.15em]">
              SALIDA DE SÍNTESIS
            </h2>
          </div>
        )}
        
        <div className={`h-px flex-1 bg-gradient-to-l from-transparent ${isPersonalMode ? 'to-[#FFA726]/30' : 'to-[#00D9FF]/30'}`} />
      </div>

      {/* Contextual Mode Banner for Personal/Existential */}
      {isPersonalMode && (
        <motion.div
          className="mb-4 px-4 py-3 rounded-lg bg-[#FFA726]/5 border border-[#FFA726]/20"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="font-['JetBrains_Mono'] text-xs text-[#FFA726]/80 leading-relaxed">
            🟦 Modo Contextual Activado — Este dilema ha sido clasificado como{' '}
            <span className="font-bold text-[#FFA726]">
              {output.dilemmaType === 'PERSONAL' ? 'personal/familiar' : 'existencial'}
            </span>
            . La respuesta utiliza lenguaje humano y cercano, sin marcos institucionales.
          </p>
        </motion.div>
      )}

      {/* Output Content with Typing Effect */}
      <div className="flex-1 overflow-y-auto">
        <pre className={`font-['JetBrains_Mono'] text-sm leading-relaxed whitespace-pre-wrap ${
          isPersonalMode ? 'text-[#F4F6F8]' : 'text-[#F4F6F8]'
        }`}>
          {displayedText}
          <motion.span
            className={`inline-block w-2 h-4 ml-1 ${isPersonalMode ? 'bg-[#FFA726]' : 'bg-[#00D9FF]'}`}
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </pre>
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="flex items-center gap-2 text-xs text-[#B0B8C1]">
          <div className={`w-2 h-2 rounded-full animate-pulse ${isPersonalMode ? 'bg-[#FFA726]' : 'bg-[#00D9FF]'}`} />
          <span className="font-['JetBrains_Mono']">
            {isPersonalMode 
              ? 'Reflexión completa — Tu criterio es lo que importa'
              : 'Procesamiento completo — Supervisión humana requerida'
            }
          </span>
        </div>
      </div>
    </motion.div>
  );
}
