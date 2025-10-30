import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Loader2, CheckCircle2, Send } from "lucide-react";

// Validation schema
const formSchema = z.object({
  nome: z.string().min(2, "Nome deve ter no mínimo 2 caracteres"),
  email: z.string().email("Email inválido"),
  whatsapp: z.string()
    .min(10, "WhatsApp inválido")
    .regex(/^[\d\s\-\(\)]+$/, "WhatsApp deve conter apenas números")
    .transform(val => val.replace(/\D/g, "")),
  clinica: z.string().optional(),
  mensagem: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

// Helper functions
const getUTMParams = () => {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || null,
    utm_medium: params.get('utm_medium') || null,
    utm_campaign: params.get('utm_campaign') || null,
    utm_term: params.get('utm_term') || null,
    utm_content: params.get('utm_content') || null,
  };
};

const getDeviceInfo = () => {
  const userAgent = navigator.userAgent;
  let deviceType = 'desktop';

  if (/mobile/i.test(userAgent)) deviceType = 'mobile';
  else if (/tablet/i.test(userAgent)) deviceType = 'tablet';

  return {
    device_type: deviceType,
    user_agent: userAgent,
    screen_resolution: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language,
  };
};

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      // Get IP address (using a public API)
      let ipAddress = null;
      try {
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        ipAddress = ipData.ip;
      } catch (error) {
        console.error('Error fetching IP:', error);
      }

      // Prepare data for Supabase
      const leadData = {
        nome: data.nome,
        email: data.email,
        whatsapp: data.whatsapp,
        clinica: data.clinica || null,
        mensagem: data.mensagem || null,
        ip_address: ipAddress,
        ...getUTMParams(),
        ...getDeviceInfo(),
        page_url: window.location.href,
        referrer: document.referrer || null,
        created_at: new Date().toISOString(),
      };

      // Insert into Supabase
      const { error } = await supabase
        .from('leads_blackfriday_2025')
        .insert([leadData]);

      if (error) throw error;

      // Success
      setIsSuccess(true);
      toast.success("Inscrição confirmada!", {
        description: "Você receberá o link da live por email. Verifique sua caixa de entrada.",
        duration: 5000,
      });

      // Reset form after 3 seconds
      setTimeout(() => {
        reset();
        setIsSuccess(false);
      }, 3000);

    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error("Erro ao enviar inscrição", {
        description: "Por favor, tente novamente ou entre em contato conosco.",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="relative py-12 md:py-24 overflow-hidden bg-gradient-to-br from-[#0A0A0A] via-[#1a0e0a] to-[#0A0A0A]">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[200px] md:w-[300px] h-[200px] md:h-[300px] rounded-full bg-[hsl(var(--f5-orange))]/20 blur-[80px] md:blur-[100px] animate-float" />
        <div className="absolute bottom-[20%] right-[10%] w-[200px] md:w-[300px] h-[200px] md:h-[300px] rounded-full bg-[hsl(var(--f5-orange))]/20 blur-[80px] md:blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto">

          {/* Title - Mobile Optimized */}
          <div className="text-center mb-8 md:mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4 px-2">
              Garanta Sua Vaga{" "}
              <span className="bg-gradient-to-r from-[hsl(var(--f5-orange))] to-[#D4AF37] bg-clip-text text-transparent">
                Gratuita
              </span>
            </h2>
            <p className="text-base md:text-lg text-[#EFEFEF] px-4">
              Preencha o formulário abaixo e receba o link exclusivo da transmissão
            </p>
          </div>

          {/* Form - Mobile Optimized */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-10 shadow-2xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              {/* Nome */}
              <div>
                <Label htmlFor="nome" className="text-white font-medium mb-2 block text-sm md:text-base">
                  Nome Completo <span className="text-[hsl(var(--f5-orange))]">*</span>
                </Label>
                <Input
                  id="nome"
                  {...register("nome")}
                  placeholder="Digite seu nome completo"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[hsl(var(--f5-orange))] focus:ring-[hsl(var(--f5-orange))] text-base h-12"
                  disabled={isSubmitting || isSuccess}
                />
                {errors.nome && (
                  <p className="text-red-400 text-xs md:text-sm mt-1">{errors.nome.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email" className="text-white font-medium mb-2 block text-sm md:text-base">
                  Email <span className="text-[hsl(var(--f5-orange))]">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="seu@email.com"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[hsl(var(--f5-orange))] focus:ring-[hsl(var(--f5-orange))] text-base h-12"
                  disabled={isSubmitting || isSuccess}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs md:text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <Label htmlFor="whatsapp" className="text-white font-medium mb-2 block text-sm md:text-base">
                  WhatsApp <span className="text-[hsl(var(--f5-orange))]">*</span>
                </Label>
                <Input
                  id="whatsapp"
                  {...register("whatsapp")}
                  placeholder="(00) 00000-0000"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[hsl(var(--f5-orange))] focus:ring-[hsl(var(--f5-orange))] text-base h-12"
                  disabled={isSubmitting || isSuccess}
                />
                {errors.whatsapp && (
                  <p className="text-red-400 text-xs md:text-sm mt-1">{errors.whatsapp.message}</p>
                )}
              </div>

              {/* Clínica (opcional) */}
              <div>
                <Label htmlFor="clinica" className="text-white font-medium mb-2 block text-sm md:text-base">
                  Nome da Clínica <span className="text-white/40 text-xs md:text-sm">(opcional)</span>
                </Label>
                <Input
                  id="clinica"
                  {...register("clinica")}
                  placeholder="Nome da sua clínica"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[hsl(var(--f5-orange))] focus:ring-[hsl(var(--f5-orange))] text-base h-12"
                  disabled={isSubmitting || isSuccess}
                />
              </div>

              {/* Mensagem (opcional) */}
              <div>
                <Label htmlFor="mensagem" className="text-white font-medium mb-2 block text-sm md:text-base">
                  Mensagem <span className="text-white/40 text-xs md:text-sm">(opcional)</span>
                </Label>
                <Textarea
                  id="mensagem"
                  {...register("mensagem")}
                  placeholder="Conte-nos um pouco sobre sua clínica ou suas dúvidas..."
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[hsl(var(--f5-orange))] focus:ring-[hsl(var(--f5-orange))] resize-none text-base"
                  disabled={isSubmitting || isSuccess}
                />
              </div>

              {/* Submit Button - Mobile Optimized */}
              <Button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full bg-gradient-to-r from-[hsl(var(--f5-orange))] to-[hsl(var(--f5-orange-dark))] hover:shadow-[0_8px_30px_hsl(var(--f5-orange)/0.5)] transition-all duration-300 text-base md:text-lg font-bold uppercase tracking-wider py-5 md:py-6 h-auto disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 md:h-5 md:w-5 animate-spin" />
                    <span className="text-sm md:text-base">Processando...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                    <span className="text-sm md:text-base">Inscrição Confirmada!</span>
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                    <span className="hidden md:inline">Garantir Minha Vaga Gratuita</span>
                    <span className="md:hidden">Garantir Vaga Agora</span>
                  </>
                )}
              </Button>

              {/* Security Notice - Mobile Optimized */}
              <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-white/50 pt-2">
                <svg className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Seus dados estão 100% seguros</span>
              </div>

            </form>
          </div>

          {/* Additional Info - Mobile Optimized */}
          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-center px-2">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-4 md:p-6">
              <div className="text-2xl md:text-3xl mb-2">📧</div>
              <div className="text-xs md:text-sm text-white/80">Link exclusivo por email</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-4 md:p-6">
              <div className="text-2xl md:text-3xl mb-2">⏰</div>
              <div className="text-xs md:text-sm text-white/80">Lembrete 24h antes</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg md:rounded-xl p-4 md:p-6">
              <div className="text-2xl md:text-3xl mb-2">🎁</div>
              <div className="text-xs md:text-sm text-white/80">Acesso aos bônus exclusivos</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
