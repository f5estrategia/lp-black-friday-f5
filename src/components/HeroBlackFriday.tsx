import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, Youtube } from "lucide-react";

// Import logos
import googlePartner from "@/assets/black-friday/parceiros/google-partner.png";
import metaPartner from "@/assets/black-friday/parceiros/meta-partner.png";
import rdStationPartner from "@/assets/black-friday/parceiros/rd-station-partner.png";

import oralUnicLogo from "@/assets/black-friday/homologados/oral-unic-logo.png";
import odontoExcellenceLogo from "@/assets/black-friday/homologados/odonto-excellence-logo.png";
import sorrifacilLogo from "@/assets/black-friday/homologados/sorrifacil-logo.png";
import oralBrasilLogo from "@/assets/black-friday/homologados/oral-brasil-logo.png";
import odontotopLogo from "@/assets/black-friday/homologados/odontotop-logo.png";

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
    <section className="relative min-h-screen pt-28 md:pt-[180px] pb-12 md:pb-24 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1a0e0a] to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--f5-orange))]/20 via-transparent to-transparent" />

        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[10%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full bg-[hsl(var(--f5-orange))]/35 blur-[80px] md:blur-[100px] animate-float" style={{ animationDelay: "0s" }} />
          <div className="absolute top-[60%] right-[10%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full bg-[hsl(var(--f5-orange))]/35 blur-[80px] md:blur-[100px] animate-float" style={{ animationDelay: "5s" }} />
          <div className="absolute bottom-[10%] left-[50%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full bg-[hsl(var(--f5-orange))]/35 blur-[80px] md:blur-[100px] animate-float" style={{ animationDelay: "10s" }} />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          {/* Partner Logos - Mobile Optimized */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-3 md:gap-6 mb-8 md:mb-12 opacity-90 animate-fade-in-up">
            <span className="text-white/70 text-xs md:text-sm font-medium">Parceiros Oficiais:</span>
            <div className="flex flex-wrap gap-4 md:gap-6 items-center justify-center">
              <img
                src={googlePartner}
                alt="Google Partner"
                className="h-6 md:h-8 w-auto opacity-70 hover:opacity-100 transition-opacity"
              />
              <img
                src={metaPartner}
                alt="Meta Partner"
                className="h-6 md:h-8 w-auto opacity-70 hover:opacity-100 transition-opacity"
              />
              <img
                src={rdStationPartner}
                alt="RD Station Partner"
                className="h-6 md:h-8 w-auto opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Headline - Mobile Optimized */}
          <div className="text-center animate-fade-in-up mb-8 md:mb-12">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 md:mb-6 leading-tight px-2">
              Black Friday Odonto 2025: Como Faturar{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--f5-orange))] via-orange-400 to-[hsl(var(--f5-orange-dark))] bg-clip-text text-transparent">
                3x Mais
              </span>{" "}
              Sem Queimar Margem
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-[#EFEFEF] max-w-4xl mx-auto leading-relaxed px-4">
              Estratégias validadas em +3.000 clínicas para criar ofertas irresistíveis que lotam sua agenda mantendo a lucratividade
            </p>
          </div>

          {/* Event Info Cards - Mobile Optimized */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto mb-8 md:mb-12 px-2">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-3 md:p-4 text-center hover:bg-white/10 transition-all">
              <Calendar className="w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--f5-orange))] mx-auto mb-1 md:mb-2" />
              <div className="text-[10px] md:text-xs text-white/60 mb-1">Data</div>
              <div className="text-xs md:text-sm font-semibold text-white leading-tight">17 de Nov</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-3 md:p-4 text-center hover:bg-white/10 transition-all">
              <Clock className="w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--f5-orange))] mx-auto mb-1 md:mb-2" />
              <div className="text-[10px] md:text-xs text-white/60 mb-1">Horário</div>
              <div className="text-xs md:text-sm font-semibold text-white">19h</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-3 md:p-4 text-center hover:bg-white/10 transition-all">
              <Youtube className="w-5 h-5 md:w-6 md:h-6 text-[hsl(var(--f5-orange))] mx-auto mb-1 md:mb-2" />
              <div className="text-[10px] md:text-xs text-white/60 mb-1">Plataforma</div>
              <div className="text-xs md:text-sm font-semibold text-white">YouTube</div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-3 md:p-4 text-center hover:bg-white/10 transition-all">
              <div className="text-xl md:text-2xl mb-1 md:mb-2">🎁</div>
              <div className="text-[10px] md:text-xs text-white/60 mb-1">Investimento</div>
              <div className="text-xs md:text-sm font-semibold text-[hsl(var(--f5-orange))]">GRATUITO</div>
            </div>
          </div>

          {/* Floating Metrics - Mobile Optimized */}
          <div className="relative max-w-3xl mx-auto mb-8 md:mb-12 px-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Metric 1 */}
              <div className="backdrop-blur-md bg-white/12 border border-white/18 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-2xl hover:scale-105 transition-all duration-300 animate-float text-center">
                <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-br from-white to-gray-200 bg-clip-text text-transparent mb-1 md:mb-2">
                  +3.000
                </div>
                <div className="text-xs md:text-sm text-[hsl(var(--text-secondary))]">Clínicas Atendidas</div>
              </div>

              {/* Metric 2 - Featured */}
              <div className="backdrop-blur-md bg-white/18 border border-[hsl(var(--f5-orange))]/40 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-[0_0_40px_hsl(var(--f5-orange)/0.3)] hover:scale-105 transition-all duration-300 animate-float text-center" style={{ animationDelay: "1.5s" }}>
                <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-br from-[hsl(var(--f5-orange))] to-orange-300 bg-clip-text text-transparent mb-1 md:mb-2">
                  900%
                </div>
                <div className="text-xs md:text-sm text-white font-medium">ROI Comprovado</div>
              </div>

              {/* Metric 3 */}
              <div className="backdrop-blur-md bg-white/12 border border-white/18 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-2xl hover:scale-105 transition-all duration-300 animate-float text-center" style={{ animationDelay: "3s" }}>
                <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-br from-white to-gray-200 bg-clip-text text-transparent mb-1 md:mb-2">
                  70%
                </div>
                <div className="text-xs md:text-sm text-[hsl(var(--text-secondary))]">Foco em Saúde</div>
              </div>
            </div>
          </div>

          {/* CTA Button - Mobile Optimized */}
          <div className="text-center px-4">
            <Button
              onClick={scrollToForm}
              size="lg"
              className="bg-gradient-to-r from-[hsl(var(--f5-orange))] to-[hsl(var(--f5-orange-dark))] hover:shadow-[0_8px_30px_hsl(var(--f5-orange)/0.5)] transition-all duration-300 hover:-translate-y-1 text-sm md:text-lg font-bold uppercase tracking-wide md:tracking-wider px-6 md:px-8 py-5 md:py-7 w-full md:w-auto animate-pulse-subtle"
            >
              <span className="hidden md:inline">GARANTIR MINHA VAGA GRATUITA</span>
              <span className="md:hidden">GARANTIR VAGA GRATUITA</span>
              <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 inline-block" />
            </Button>

            <div className="mt-3 md:mt-4 flex items-center justify-center gap-2 text-xs md:text-sm text-white/60">
              <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Seus dados estão 100% seguros</span>
            </div>
          </div>

          {/* Social Proof - Mobile Optimized */}
          <div className="mt-10 md:mt-16 text-center px-2">
            <div className="text-xs md:text-sm text-white/50 mb-4 md:mb-6">Homologados por:</div>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
              <img
                src={oralUnicLogo}
                alt="Oral Unic"
                className="h-8 md:h-10 w-auto opacity-40 hover:opacity-70 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src={odontoExcellenceLogo}
                alt="Odonto Excellence"
                className="h-8 md:h-10 w-auto opacity-40 hover:opacity-70 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src={sorrifacilLogo}
                alt="SorriFacil"
                className="h-8 md:h-10 w-auto opacity-40 hover:opacity-70 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src={oralBrasilLogo}
                alt="Oral Brasil"
                className="h-8 md:h-10 w-auto opacity-40 hover:opacity-70 transition-opacity grayscale hover:grayscale-0"
              />
              <img
                src={odontotopLogo}
                alt="Odontotop"
                className="h-8 md:h-10 w-auto opacity-40 hover:opacity-70 transition-opacity grayscale hover:grayscale-0"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroBlackFriday;
