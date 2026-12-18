import { trackWhatsApp } from "@/lib/analytics";
import { useEffect, useState, type FormEvent } from "react";
import { Mail, MessageCircle, MapPin, ArrowRight, Send } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/contexts/I18nContext";

export function Contact({ standalone = false }: { standalone?: boolean } = {}) {
  const Heading = standalone ? "h1" : "h2";
  const { t } = useI18n();

  const subjects = t.assistant.services;

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  useEffect(() => {
    const saved = sessionStorage.getItem("evo-contact-prefill");
    if (!saved) return;
    sessionStorage.removeItem("evo-contact-prefill");
    try {
      const prefill = JSON.parse(saved) as {
        name?: string;
        subject?: string;
        message?: string;
      };
      setForm((current) => ({
        ...current,
        name: prefill.name ?? current.name,
        subject: subjects.includes(prefill.subject ?? "")
          ? prefill.subject!
          : subjects[0],
        message: prefill.message ?? current.message,
      }));
    } catch {
      sessionStorage.removeItem("evo-contact-prefill");
    }
  }, [subjects]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Informe um e-mail corporativo válido.");
      return;
    }

    const text = `Olá, vim pelo site da Evolves!\n\nNome: ${name}\nE-mail: ${email}\nAssunto: ${form.subject}\n\nMensagem:\n${message}`;
    const url = `https://wa.me/5513981326869?text=${encodeURIComponent(text)}`;
    trackWhatsApp("contact_form");
    window.open(url, "_blank");
    toast.success("Abrindo WhatsApp para enviar a proposta diretamente.");
  }

  const field =
    "w-full min-h-11 rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-action focus:ring-1 focus:ring-ring";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-border bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <div className="eyebrow">
            <span>{t.contact.eyebrow}</span>
          </div>

          <Heading id="contact-heading" className="section-heading mt-4">
            {t.contact.title}
          </Heading>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.contact.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 md:col-span-5">
            <div className="border-b border-border py-6">
              <div className="flex items-center gap-3 text-muted-foreground mb-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  E-mail Corporativo
                </span>
              </div>
              <a
                href="mailto:contato@evolvestecnologia.com.br"
                className="text-sm font-medium text-foreground hover:text-action transition-colors"
              >
                contato@evolvestecnologia.com.br
              </a>
              <p className="mt-1 text-xs text-muted-foreground font-mono">
                Retorno formal em até 24h úteis.
              </p>
            </div>

            <div className="border-b border-border py-6">
              <div className="flex items-center gap-3 text-muted-foreground mb-2">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  WhatsApp Corporativo
                </span>
              </div>
              <a
                href="https://wa.me/5513981326869"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-foreground hover:text-action transition-colors font-mono"
              >
                +55 (13) 98132-6869
              </a>
              <p className="mt-1 text-xs text-muted-foreground font-mono">
                Atendimento direto com engenheiro de software.
              </p>
            </div>

            <div className="border-b border-border py-6">
              <div className="flex items-center gap-3 text-muted-foreground mb-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {t.footer.opsTitle}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-foreground">
                🇵🇹 {t.footer.countryPT} · 🇬🇧 {t.footer.countryUK} · 🇧🇷{" "}
                {t.footer.countryBR} · 🇳🇿 {t.footer.countryNZ}
              </p>
              <p className="mt-1 text-xs text-muted-foreground font-mono">
                {t.footer.opsDesc}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-card p-8 md:col-span-7 space-y-4"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground mb-2"
              >
                {t.contact.nameLabel}
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ex: Carlos Silva"
                className={field}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="carlos@empresa.com"
                  className={field}
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  {t.contact.subjectLabel}
                </label>
                <select
                  id="subject"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className={field}
                >
                  {subjects.map((s) => (
                    <option
                      key={s}
                      value={s}
                      className="bg-card text-foreground"
                    >
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground mb-2"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Descreva o escopo, prazo desejado e requisitos..."
                className={field}
              />
            </div>

            <button
              type="submit"
              className="button-primary w-full cursor-pointer"
            >
              <span>{t.contact.submitButton}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
