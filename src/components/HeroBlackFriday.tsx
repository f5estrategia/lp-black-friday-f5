import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, Youtube } from "lucide-react";

const HeroBlackFriday = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById("contato");
    if (formSection) {
      const headerHeight = 100;
      const targetPosition = formSection.offsetTop - headerHeight - 20;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen pt-[180px] pb-24 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1a0e0a] to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--f5-orange))]/20 via-transparent to-transparent" />

        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] rounded-full bg-[hsl(var(--f5-orange))]/35 blur-[100px] animate-float" style={{ animationDelay: "0s" }} />
          <div className="absolute top-[60%] right-[10%] w-[400px] h-[400px] rounded-full bg-[hsl(var(--f5-orange))]/35 blur-[100px] animate-float" style={{ animationDelay: "5s" }} />
          <div className="absolute bottom-[10%] left-[50%] w-[400px] h-[400px] rounded-full bg-[hsl(var(--f5-orange))]/35 blur-[100px] animate-float" style={{ animationDelay: "10s" }} />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          {/* Partner Logos */}
          <div className="flex justify-center items-center gap-6 mb-12 opacity-90 animate-fade-in-up">
            <span className="text-white/70 text-sm font-medium">Parceiros Oficiais:</span>
            <div className="flex gap-4 items-center">
              <span className="text-white/70 text-xs">Google Partner</span>
              <span className="text-white/70 text-xs">•</span>
              <span className="text-white/70 text-xs">Meta Partner</span>
              <span className="text-white/70 text-xs">•</span>
              <span className="text-white/70 text-xs">RD Station Partner</span>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center animate-fade-in-up mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
              Black Friday Odonto 2025: Como Faturar{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--f5-orange))] via-orange-400 to-[hsl(var(--f5-orange-dark))] bg-clip-text text-transparent">
                3x Mais
              </span>{" "}
              Sem Queimar Margem
            </h1>

            <p className="text-lg md:text-xl text-[#EFEFEF] max-w-4xl mx-auto leading-relaxed">
              Estratégias validadas em +3.000 clínicas para criar ofertas irresistíveis que lotam sua agenda mantendo a lucratividade
            </p>
          </div>

          {/* Event Info Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all">
              <Calendar className="w-6 h-6 text-[hsl(var(--f5-orange))] mx-auto mb-2" />
              <div className="text-xs text-white/60 mb-1">Data</div>
              <div className="text-sm font-semibold text-white">17 de Novembro</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all">
              <Clock className="w-6 h-6 text-[hsl(var(--f5-orange))] mx-auto mb-2" />
              <div className="text-xs text-white/60 mb-1">Horário</div>
              <div className="text-sm font-semibold text-white">19h</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all">
              <Youtube className="w-6 h-6 text-[hsl(var(--f5-orange))] mx-auto mb-2" />
              <div className="text-xs text-white/60 mb-1">Plataforma</div>
              <div className="text-sm font-semibold text-white">YouTube</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-all">
              <div className="text-2xl mb-2">🎁</div>
              <div className="text-xs text-white/60 mb-1">Investimento</div>
              <div className="text-sm font-semibold text-[hsl(var(--f5-orange))]">GRATUITO</div>
            </div>
          </div>

          {/* Floating Metrics */}
          <div className="relative max-w-3xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Metric 1 */}
              <div className="backdrop-blur-md bg-white/12 border border-white/18 rounded-2xl p-6 shadow-2xl hover:scale-105 transition-all duration-300 animate-float">
                <div className="text-3xl font-extrabold bg-gradient-to-br from-white to-gray-200 bg-clip-text text-transparent mb-2">
                  +3.000
                </div>
                <div className="text-sm text-[hsl(var(--text-secondary))]">Clínicas Atendidas</div>
              </div>

              {/* Metric 2 - Featured */}
              <div className="backdrop-blur-md bg-white/18 border border-[hsl(var(--f5-orange))]/40 rounded-2xl p-6 shadow-[0_0_40px_hsl(var(--f5-orange)/0.3)] hover:scale-105 transition-all duration-300 animate-float" style={{ animationDelay: "1.5s" }}>
                <div className="text-3xl font-extrabold bg-gradient-to-br from-[hsl(var(--f5-orange))] to-orange-300 bg-clip-text text-transparent mb-2">
                  900%
                </div>
                <div className="text-sm text-white font-medium">ROI Comprovado</div>
              </div>

              {/* Metric 3 */}
              <div className="backdrop-blur-md bg-white/12 border border-white/18 rounded-2xl p-6 shadow-2xl hover:scale-105 transition-all duration-300 animate-float" style={{ animationDelay: "3s" }}>
                <div className="text-3xl font-extrabold bg-gradient-to-br from-white to-gray-200 bg-clip-text text-transparent mb-2">
                  70%
                </div>
                <div className="text-sm text-[hsl(var(--text-secondary))]">Foco em Saúde</div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center px-4">
            <Button
              onClick={scrollToForm}
              size="lg"
              className="bg-gradient-to-r from-[hsl(var(--f5-orange))] to-[hsl(var(--f5-orange-dark))] hover:shadow-[0_8px_30px_hsl(var(--f5-orange)/0.5)] transition-all duration-300 hover:-translate-y-1 text-lg font-bold uppercase tracking-wider px-8 py-7 w-full md:w-auto animate-pulse-subtle"
            >
              GARANTIR MINHA VAGA GRATUITA
              <ArrowRight className="ml-2 h-5 w-5 inline-block" />
            </Button>

            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-white/60">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Seus dados estão 100% seguros</span>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-16 text-center">
            <div className="text-sm text-white/50 mb-4">Homologados por:</div>
            <div className="flex flex-wrap justify-center items-center gap-6 text-white/40 text-xs">
              <span>Oral Unic</span>
              <span>•</span>
              <span>Odonto Excellence</span>
              <span>•</span>
              <span>SorriFacil</span>
              <span>•</span>
              <span>Oral Brasil</span>
              <span>•</span>
              <span>Odontotop</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroBlackFriday;
