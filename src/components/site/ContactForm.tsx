import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Send } from "lucide-react";
import { whatsappLink } from "./data";

const schema = z.object({
  name: z.string().trim().min(1, "Escribe tu nombre").max(100, "Máximo 100 caracteres"),
  interest: z.string().trim().min(1).max(60),
  message: z.string().trim().min(1, "Escribe tu mensaje").max(1000, "Máximo 1000 caracteres"),
});

const INTERESTS = ["Inscribir a mi hijo/a", "Hacer una donación", "Ser voluntario/a", "Alianza o patrocinio", "Otro"];

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ name: fd.get("name"), interest: fd.get("interest"), message: fd.get("message") });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const { name, interest, message } = parsed.data;
    window.open(whatsappLink(`Hola, soy ${name}.\nMotivo: ${interest}\n\n${message}`), "_blank", "noopener,noreferrer");
  }

  const field = "w-full rounded-sm border border-input bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-red focus:outline-hidden focus:ring-2 focus:ring-red/30";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="cf-name" className="mb-2 block text-sm font-semibold uppercase tracking-wider">Nombre</label>
        <input id="cf-name" name="name" maxLength={100} placeholder="Tu nombre completo" className={field} aria-invalid={!!errors["name"]} />
        {errors["name"] && <p className="mt-1 text-sm text-destructive">{errors["name"]}</p>}
      </div>
      <div>
        <label htmlFor="cf-interest" className="mb-2 block text-sm font-semibold uppercase tracking-wider">Me interesa</label>
        <select id="cf-interest" name="interest" className={field} defaultValue={INTERESTS[0]}>
          {INTERESTS.map((i) => <option key={i}>{i}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-2 block text-sm font-semibold uppercase tracking-wider">Mensaje</label>
        <textarea id="cf-message" name="message" rows={4} maxLength={1000} placeholder="Cuéntanos cómo podemos ayudarte" className={field} aria-invalid={!!errors["message"]} />
        {errors["message"] && <p className="mt-1 text-sm text-destructive">{errors["message"]}</p>}
      </div>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-red px-6 py-4 font-bold uppercase tracking-wider text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_var(--red)]">
        <Send className="size-4" /> Enviar por WhatsApp
      </button>
      <p className="text-center text-xs text-muted-foreground">Tu mensaje se abrirá en WhatsApp listo para enviar.</p>
    </form>
  );
}
