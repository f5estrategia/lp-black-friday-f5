import { Gift, Users, Megaphone, Briefcase } from "lucide-react";

const Solution = () => {
  const pilares = [
    {
      numero: 1,
      nome: "OFERTA IRRESISTÍVEL",
      icone: Gift,
      topicos: [
        "Como estruturar pacotes que vendem sem queimar margem",
        "Precificação estratégica: desconto real vs. desconto percebido",
        "Gatilhos mentais validados (escassez, urgência, prova social)"
      ]
    },
    {
      numero: 2,
      nome: "PÚBLICO CERTO",
      icone: Users,
      topicos: [
        "Base atual, leads antigos ou público frio: quem abordar primeiro?",
        "Segmentação por procedimento e perfil de paciente",
        "Técnica de reativação de pacientes inativos"
      ]
    },
    {
      numero: 3,
      nome: "CANAIS DE DIVULGAÇÃO",
      icone: Megaphone,
      topicos: [
        "Mix ideal: Meta Ads, Google Ads, WhatsApp, e-mail marketing",
        "Orçamento sugerido por porte de clínica",
        "Timing perfeito: quando começar as campanhas"
      ]
    },
    {
      numero: 4,
      nome: "ESTRUTURA DE ATENDIMENTO",
      icone: Briefcase,
      topicos: [
        "Como preparar sua equipe para converter em alto volume",
        "Scripts de abordagem específicos para Black Friday",
        "CRM configurado: zero vazamento de leads"
      ]
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0A0A]">
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(hsl(var(--f5-orange)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--f5-orange)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          {/* Title */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white via-white to-[hsl(var(--f5-orange))] bg-clip-text text-transparent">
                Nesta Live Exclusiva, Você Vai Descobrir:
              </span>
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-12 h-12 rounded-full bg-[hsl(var(--f5-orange))]/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-[hsl(var(--f5-orange))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">
                Os 4 Pilares de uma Black Friday Odontológica Lucrativa
              </h3>
            </div>
          </div>

          {/* Pilares Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {pilares.map((pilar) => {
              const IconComponent = pilar.icone;
              return (
                <div
                  key={pilar.numero}
                  className="group relative bg-gradient-to-br from-[#0A0A0A] via-[hsl(var(--f5-orange))]/5 to-[#0A0A0A] border-2 border-[hsl(var(--f5-orange))] rounded-xl p-8 hover:shadow-[0_0_30px_hsl(var(--f5-orange)/0.3)] hover:-translate-y-2 transition-all duration-300"
                >
                  {/* Number Badge */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-[hsl(var(--f5-orange))]/20 flex items-center justify-center border border-[hsl(var(--f5-orange))]/40">
                    <span className="text-2xl font-bold text-[hsl(var(--f5-orange))]">{pilar.numero}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-[hsl(var(--f5-orange))]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 text-[hsl(var(--f5-orange))]" />
                  </div>

                  {/* Title */}
                  <h4 className="text-xl font-bold text-white mb-4">{pilar.nome}</h4>

                  {/* Topics */}
                  <ul className="space-y-3">
                    {pilar.topicos.map((topico, index) => (
                      <li key={index} className="flex items-start gap-3 text-[#EFEFEF]">
                        <span className="text-[hsl(var(--f5-orange))] mt-1 flex-shrink-0">✓</span>
                        <span className="text-sm leading-relaxed">{topico}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Bonus Section */}
          <div className="relative mt-16 animate-fade-in-up">
            <div className="bg-gradient-to-br from-[#2d2416] via-[#1a1510] to-[#0A0A0A] border-2 border-dashed border-[#D4AF37] rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(212,175,55,0.2)]">

              {/* Bonus Badge */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                <div className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg">
                  Bônus Exclusivo
                </div>
              </div>

              <div className="text-center">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#D4AF37]/20 mb-6 animate-pulse">
                  <Gift className="w-10 h-10 text-[#D4AF37]" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                  BÔNUS EXCLUSIVOS PARA QUEM PARTICIPAR AO VIVO
                </h3>

                {/* Bonus Items */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/5 backdrop-blur-sm border border-[#D4AF37]/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <svg className="w-6 h-6 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <h4 className="text-lg font-bold text-white">Mini Treinamento CRC Completo</h4>
                    </div>
                    <p className="text-sm text-[#EFEFEF] text-left">
                      Como Receber e Converter leads em pacientes pagantes - Metodologia validada em +3.000 clínicas
                    </p>
                    <div className="mt-3 text-xs text-[#D4AF37] font-semibold">Duração: 15-20 minutos</div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-sm border border-[#D4AF37]/30 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <svg className="w-6 h-6 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <h4 className="text-lg font-bold text-white">E-book CRC para Download</h4>
                    </div>
                    <p className="text-sm text-[#EFEFEF] text-left">
                      Material completo de apoio para implementação imediata
                    </p>
                    <div className="mt-3 text-xs text-[#D4AF37] font-semibold">Formato PDF + Checklist</div>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="text-2xl text-[#595959] line-through">R$ 497,00</div>
                  <div className="text-5xl font-extrabold text-[#D4AF37]">R$ 0,00</div>
                </div>
                <div className="mb-6 text-sm text-white/60">Somente para participantes da live ao vivo</div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    const formSection = document.getElementById("contato");
                    if (formSection) {
                      const headerHeight = 100;
                      const targetPosition = formSection.offsetTop - headerHeight - 20;
                      window.scrollTo({ top: targetPosition, behavior: "smooth" });
                    }
                  }}
                  className="inline-flex items-center justify-center bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] px-8 py-4 rounded-xl font-bold text-lg uppercase tracking-wider shadow-[0_10px_40px_rgba(212,175,55,0.4)] hover:shadow-[0_15px_50px_rgba(212,175,55,0.6)] hover:-translate-y-1 transition-all duration-300"
                >
                  Garantir Minha Vaga + Bônus Gratuitos
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Solution;
