"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { areas } from "@/lib/areas";
import { whatsappLink } from "@/lib/site";

type Campo = "nome" | "email";
type Errors = Partial<Record<Campo, string>>;

const regras: Record<Campo, (v: string) => string | undefined> = {
  nome: (v) => (v.trim().length < 2 ? "Escreva seu nome para o Dr. Nilton saber com quem está falando." : undefined),
  email: (v) => {
    const t = v.trim();
    if (!t) return "Escreva um e-mail para receber o retorno.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) return `Confira o e-mail: “${t}” parece incompleto. Exemplo: nome@email.com.`;
  },
};

/**
 * Nome, e-mail e mensagem, como no site antigo. O envio monta o texto e abre o
 * WhatsApp do escritório (sem servidor de e-mail). Validação no blur, nunca a
 * cada tecla; o erro some assim que o campo fica válido; nada do que foi
 * digitado é apagado.
 */
export default function ContactForm({ areaInicial = "" }: { areaInicial?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [tocados, setTocados] = useState<Partial<Record<Campo, boolean>>>({});
  const [resumo, setResumo] = useState("");
  const [enviado, setEnviado] = useState<{ nome: string; link: string; bloqueado: boolean } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const validar = (campo: Campo, valor: string) => {
    const msg = regras[campo](valor);
    setErrors((e) => ({ ...e, [campo]: msg }));
    return msg;
  };

  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const campo = e.target.name as Campo;
    setTocados((t) => ({ ...t, [campo]: true }));
    validar(campo, e.target.value);
  };

  // depois do primeiro blur, revalida a cada tecla para o erro sumir na hora
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const campo = e.target.name as Campo;
    if (tocados[campo]) validar(campo, e.target.value);
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome") || "").trim();
    const email = String(f.get("email") || "").trim();
    const area = String(f.get("area") || "");
    const mensagem = String(f.get("mensagem") || "").trim();
    const errs: Errors = { nome: regras.nome(nome), email: regras.email(email) };
    setErrors(errs);
    setTocados({ nome: true, email: true });
    const comErro = (Object.keys(errs) as Campo[]).filter((k) => errs[k]);
    if (comErro.length) {
      setResumo(comErro.length === 1 ? "Falta corrigir 1 campo antes de enviar." : `Falta corrigir ${comErro.length} campos antes de enviar.`);
      (formRef.current?.querySelector(`[name=${comErro[0]}]`) as HTMLElement | null)?.focus();
      return;
    }
    setResumo("");
    const texto = [`Olá, Dr. Nilton. Meu nome é ${nome}.`, area && `Assunto: ${area}.`, mensagem, `E-mail para retorno: ${email}`]
      .filter(Boolean)
      .join("\n\n");
    const link = whatsappLink(texto);
    const janela = window.open(link, "_blank", "noopener");
    setEnviado({ nome: nome.split(" ")[0], link, bloqueado: !janela });
  }

  if (enviado) {
    return (
      <div className="form-ok" role="status">
        <h3>Mensagem pronta, {enviado.nome}.</h3>
        <p className="muted" style={{ marginTop: 8 }}>
          {enviado.bloqueado
            ? "Seu navegador não abriu o WhatsApp sozinho. Toque no botão abaixo para abrir a conversa com o texto já escrito."
            : "Abrimos o WhatsApp do escritório com o seu texto. Toque em enviar por lá para concluir o contato."}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}>
          {enviado.bloqueado && (
            <a className="btn btn-primary" href={enviado.link} target="_blank" rel="noopener">Abrir o WhatsApp</a>
          )}
          <button className="btn btn-ghost" onClick={() => setEnviado(null)}>Escrever outra mensagem</button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <p className="form-status" role="alert">{resumo}</p>
      <div className="field">
        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" autoComplete="name" required onBlur={onBlur} onChange={onChange}
          aria-invalid={!!errors.nome} aria-describedby="nome-err" />
        <span className="err" id="nome-err">{errors.nome}</span>
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required onBlur={onBlur} onChange={onChange}
          aria-invalid={!!errors.email} aria-describedby="email-err" />
        <span className="err" id="email-err">{errors.email}</span>
      </div>
      <div className="field">
        <label htmlFor="area">Assunto (opcional)</label>
        <select id="area" name="area" defaultValue={areaInicial}>
          <option value="">Selecione a área</option>
          {areas.map((a) => <option key={a.slug} value={a.titulo}>{a.titulo}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="mensagem">Mensagem (opcional)</label>
        <textarea id="mensagem" name="mensagem" placeholder="Ex.: recebi uma intimação e queria entender os próximos passos." />
      </div>
      <button className="btn btn-primary" type="submit">
        Enviar pelo WhatsApp <ArrowRight size={16} aria-hidden />
      </button>
      <p className="form-note">
        Seus dados são usados só para responder a este contato. Veja a <Link className="link" href="/politica-de-privacidade">política de privacidade</Link>.
      </p>
    </form>
  );
}
