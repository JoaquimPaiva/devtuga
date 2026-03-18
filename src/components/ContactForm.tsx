import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "./Section";
import SeniorButton from "./SeniorButton";
import { toast } from "sonner";

const ease = [0.16, 1, 0.3, 1] as const;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!formData.email.trim()) newErrors.email = "Email é obrigatório";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Email inválido";
    if (!formData.type) newErrors.type = "Selecione um tipo de projecto";
    if (!formData.message.trim()) newErrors.message = "Mensagem é obrigatória";
    else if (formData.message.trim().length < 20)
      newErrors.message = "Mensagem deve ter pelo menos 20 caracteres";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    toast.success("Mensagem enviada com sucesso!", {
      description: "Responderei dentro de 24-48 horas.",
    });
  };

  const inputClasses =
    "w-full bg-secondary/50 border border-border/40 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-300";
  const labelClasses = "text-xs font-mono uppercase tracking-wider text-muted-foreground/60 mb-2 block";
  const errorClasses = "text-xs text-destructive mt-1.5 font-mono";

  return (
    <div className="relative">
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center bottom, hsl(195 70% 52% / 0.04) 0%, transparent 60%)",
        }}
      />
      <Section id="contacto" className="relative z-10 py-24 md:py-40">
        <div className="grid md:grid-cols-5 gap-16 md:gap-20">
          {/* Left - CTA text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="md:col-span-2"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-6 block">
              Próximo Passo
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-4 leading-[1.05] tracking-[-0.03em]">
              Vamos construir algo
              <br />
              <span className="font-serif italic text-muted-foreground">que importa.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Disponível para projectos freelance, consultoria técnica
              e colaborações de longo prazo.
            </p>

            <div className="space-y-4 border-t border-border/30 pt-8">
              <div>
                <span className="text-xs font-mono text-muted-foreground/50 uppercase tracking-wider">Email</span>
                <p className="text-sm text-foreground mt-1">hello@dev.senior</p>
              </div>
              <div>
                <span className="text-xs font-mono text-muted-foreground/50 uppercase tracking-wider">Resposta</span>
                <p className="text-sm text-foreground mt-1">Dentro de 24-48h</p>
              </div>
              <div>
                <span className="text-xs font-mono text-muted-foreground/50 uppercase tracking-wider">Localização</span>
                <p className="text-sm text-foreground mt-1">Portugal / Remoto</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="md:col-span-3"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease }}
                  className="border-glow rounded-2xl bg-card/50 p-10 md:p-14 text-center flex flex-col items-center justify-center min-h-[400px]"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <span className="text-accent text-xl">✓</span>
                  </div>
                  <h3 className="text-2xl font-medium text-foreground mb-3">Mensagem Enviada</h3>
                  <p className="text-muted-foreground max-w-sm leading-relaxed mb-6">
                    Obrigado pelo contacto. Vou analisar a sua mensagem e responder dentro de 24-48 horas.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", type: "", message: "" });
                    }}
                    className="text-sm text-accent hover:text-foreground transition-colors font-mono"
                  >
                    Enviar outra mensagem →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="border-glow rounded-2xl bg-card/30 p-8 md:p-10 space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className={labelClasses}>Nome</label>
                      <input
                        type="text"
                        placeholder="O seu nome"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: "" });
                        }}
                        className={inputClasses}
                      />
                      {errors.name && <p className={errorClasses}>{errors.name}</p>}
                    </div>
                    <div>
                      <label className={labelClasses}>Email</label>
                      <input
                        type="email"
                        placeholder="email@exemplo.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        className={inputClasses}
                      />
                      {errors.email && <p className={errorClasses}>{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Tipo de Projecto</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {["Freelance", "Consultoria", "Longo Prazo", "Outro"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, type });
                            if (errors.type) setErrors({ ...errors, type: "" });
                          }}
                          className={`text-xs font-mono px-3 py-2.5 rounded-lg border transition-all duration-300 ${
                            formData.type === type
                              ? "border-accent/50 bg-accent/10 text-accent"
                              : "border-border/40 bg-secondary/30 text-muted-foreground/60 hover:border-border/60 hover:text-muted-foreground"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                    {errors.type && <p className={errorClasses}>{errors.type}</p>}
                  </div>

                  <div>
                    <label className={labelClasses}>Mensagem</label>
                    <textarea
                      placeholder="Descreva o seu projecto, objectivos e timeline esperada..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: "" });
                      }}
                      className={`${inputClasses} resize-none`}
                    />
                    {errors.message && <p className={errorClasses}>{errors.message}</p>}
                    <span className="text-[11px] text-muted-foreground/30 font-mono mt-1 block text-right">
                      {formData.message.length} caracteres
                    </span>
                  </div>

                  <div className="pt-2">
                    <SeniorButton>Enviar Mensagem</SeniorButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </Section>
    </div>
  );
};

export default ContactForm;
