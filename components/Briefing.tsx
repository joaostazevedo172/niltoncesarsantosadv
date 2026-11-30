"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { areas, grupos, whatsappLink } from "@/lib/siteConfig";
import { limpar, LIMITES, EMAIL_RE } from "@/lib/sanitize";

const QUEM = [
  { v: "pessoas", b: "Para mim ou minha família", s: "Questões pessoais e do dia a dia" },
  { v: "empresas", b: "Para minha empresa", s: "Sociedade, contratos, tributos" },
  { v: "publico", b: "Órgão público ou campanha", s: "Licitações, servidores, eleições" },
  { v: "", b: "Ainda não sei", s: "Quero uma orientação inicial" },
];
const PRAZOS = ["Sem prazo definido", "Recebi intimação ou citação", "Tenho audiência marcada", "Prazo nos próximos dias", "Não sei"];

type Erros = Partial<Record<"nome" | "email" | "consentimento", string>>;

/**
 * Briefing em 3 etapas (padrão do site Seu Logotipo): dados → sobre o caso → relato.
 * Nada é guardado no site: os campos são sanitizados e a mensagem abre pronta no WhatsApp.
 */
export default function Briefing({ areaInicial = "" }: { areaInicial?: string }) {
  const [etapa, setEtapa] = useState(1);
  const [erros, setErros] = useState<Erros>({});
  const [status, setStatus] = useState("");
  const [quem, setQuem] = useState(areaInicial ? areas.find((a) => a.titulo === areaInicial)?.grupo ?? "" : "");
  const [done, setDone] = useState<{ nome: string; link: string; blocked: boolean } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const val = (n: string) => (form.current?.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "";
  const foco = (n: string) => (form.current?.querySelector(`[name="${n}"]`) as HTMLElement | null)?.focus();

  function checarEtapa1() {
    const nome = limpar(val("nome"), LIMITES.nome), email = limpar(val("email"), LIMITES.email);
    const e: Erros = {
      nome: nome.length < 2 ? "Escreva seu nome para o Dr. Nilton saber com quem está falando." : undefined,
      email: !email ? "Escreva um e-mail para receber o retorno." : !EMAIL_RE.test(email) ? `Confira o e-mail: “${email}” parece incompleto. Exemplo: nome@email.com.` : undefined,
    };
    setErros(e);
    const bad = (["nome", "email"] as const).filter((k) => e[k]);
    if (bad.length) { setStatus(bad.length === 1 ? "Falta corrigir 1 campo." : "Falta corrigir 2 campos."); foco(bad[0]); return false; }
    setStatus(""); return true;
  }

  function avancar() {
    if (etapa === 1 && !checarEtapa1()) return;
    setEtapa((x) => Math.min(3, x + 1));
    setTimeout(() => form.current?.querySelector<HTMLElement>("fieldset:not([hidden]) input, fieldset:not([hidden]) select, fieldset:not([hidden]) textarea")?.focus(), 30);
  }

  function enviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (etapa < 3) return avancar();
    const f = new FormData(ev.currentTarget);
    if (limpar(f.get("empresa_site"), 80)) return; // honeypot
    if (f.get("consentimento") !== "sim") {
      setErros((x) => ({ ...x, consentimento: "Marque a caixa para concordar com o uso dos dados só para este contato." }));
      setStatus("Falta 1 confirmação antes de enviar."); foco("consentimento"); return;
    }
    if (!checarEtapa1()) { setEtapa(1); return; }
    const nome = limpar(f.get("nome"), LIMITES.nome);
    const email = limpar(f.get("email"), LIMITES.email);
    const tel = limpar(f.get("telefone"), 30).replace(/[^\d()+\s-]/g, "");
    const cidade = limpar(f.get("cidade"), 60);
    const area = limpar(f.get("area"), LIMITES.assunto);
    const areaOk = areas.some((a) => a.titulo === area) ? area : "";
    const quemTxt = QUEM.find((q) => q.v === quem)?.b ?? "";
    const prazos = f.getAll("prazo").map((p) => limpar(p, 40)).filter((p) => PRAZOS.includes(p));
    const relato = limpar(f.get("relato"), LIMITES.mensagem, true);
    const linhas = [
      `Olá, Dr. Nilton. Meu nome é ${nome}.`,
      [quemTxt && `Atendimento: ${quemTxt}`, areaOk && `Área: ${areaOk}`, prazos.length ? `Prazo: ${prazos.join(", ")}` : ""].filter(Boolean).join("\n"),
      relato,
      [`E-mail: ${email}`, tel && `Telefone: ${tel}`, cidade && `Cidade: ${cidade}`].filter(Boolean).join("\n"),
    ].filter(Boolean);
    const link = whatsappLink(linhas.join("\n\n"));
    const w = window.open(link, "_blank", "noopener,noreferrer");
    setDone({ nome: nome.split(" ")[0], link, blocked: !w });
  }

  if (done) {
    return (
      <div className="brief"><div className="brief-ok" role="status">
        <h3>Mensagem pronta, {done.nome}.</h3>
        <p>{done.blocked ? "Seu navegador não abriu o WhatsApp sozinho. Toque no botão abaixo para abrir a conversa com tudo já escrito." : "Abrimos o WhatsApp do escritório com as suas respostas organizadas. Toque em enviar por lá para concluir o contato."}</p>
        <div className="brief-nav" style={{ width: "100%", maxWidth: 420 }}>
          {done.blocked && <a className="btn" href={done.link} target="_blank" rel="noopener noreferrer">Abrir o WhatsApp</a>}
          <button className="btn ghost" type="button" onClick={() => { setDone(null); setEtapa(1); }}>Escrever outra mensagem</button>
        </div>
      </div></div>
    );
  }

  const titulos = ["Seus dados", "Sobre o caso", "O que aconteceu"];
  const areasDoGrupo = quem ? areas.filter((a) => a.grupo === quem) : areas;

  return (
    <form ref={form} className="brief" onSubmit={enviar} noValidate>
      <div className="brief-top"><h3>{titulos[etapa - 1]}</h3><span>Etapa {etapa} de 3</span></div>
      <div className="pbar" aria-hidden><i style={{ width: `${(etapa / 3) * 100}%` }} /></div>
      <p className="brief-status" role="alert">{status}</p>

      <fieldset hidden={etapa !== 1}>
        <legend className="sr-only">Seus dados</legend>
        <div className="f-row">
          <div className="field">
            <label className="lbl" htmlFor="b-nome">Seu nome</label>
            <input id="b-nome" name="nome" autoComplete="name" maxLength={LIMITES.nome} aria-invalid={!!erros.nome} aria-describedby="e-nome" required />
            <span className="err" id="e-nome">{erros.nome}</span>
          </div>
          <div className="field">
            <label className="lbl" htmlFor="b-email">E-mail</label>
            <input id="b-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={LIMITES.email} aria-invalid={!!erros.email} aria-describedby="e-email" required />
            <span className="err" id="e-email">{erros.email}</span>
          </div>
        </div>
        <div className="f-row">
          <div className="field">
            <label className="lbl" htmlFor="b-tel">Telefone <span className="opt">(opcional)</span></label>
            <input id="b-tel" name="telefone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30} />
          </div>
          <div className="field">
            <label className="lbl" htmlFor="b-cidade">Cidade <span className="opt">(opcional)</span></label>
            <input id="b-cidade" name="cidade" autoComplete="address-level2" maxLength={60} />
          </div>
        </div>
      </fieldset>

      <fieldset hidden={etapa !== 2}>
        <legend>Para quem é o atendimento?</legend>
        <div className="pick">
          {QUEM.map((q) => (
            <label key={q.b}><input type="radio" name="quem" value={q.v} checked={quem === q.v} onChange={() => setQuem(q.v)} /><b>{q.b}</b><small>{q.s}</small></label>
          ))}
        </div>
        <div className="field">
          <label className="lbl" htmlFor="b-area">Área do Direito <span className="opt">(opcional)</span></label>
          <select id="b-area" name="area" defaultValue={areaInicial}>
            <option value="">Não sei / prefiro explicar</option>
            {(quem ? grupos.filter((g) => g.id === quem) : grupos).map((g) => (
              <optgroup key={g.id} label={g.titulo}>{areasDoGrupo.filter((a) => a.grupo === g.id).map((a) => <option key={a.slug} value={a.titulo}>{a.titulo}</option>)}</optgroup>
            ))}
          </select>
        </div>
        <fieldset>
          <legend>Há algum prazo? <span className="opt" style={{ color: "var(--muted-dark)" }}>(opcional)</span></legend>
          <div className="chips">{PRAZOS.map((p) => <label key={p}><input type="checkbox" name="prazo" value={p} /><span>{p}</span></label>)}</div>
        </fieldset>
      </fieldset>

      <fieldset hidden={etapa !== 3}>
        <legend className="sr-only">O que aconteceu</legend>
        <div className="field">
          <label className="lbl" htmlFor="b-relato">Conte em poucas linhas o que aconteceu <span className="opt">(opcional)</span></label>
          <textarea id="b-relato" name="relato" rows={5} maxLength={LIMITES.mensagem} placeholder="Ex.: recebi uma intimação para depor e queria entender os próximos passos." />
        </div>
        <div aria-hidden style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
          <label htmlFor="b-hp">Não preencha</label><input id="b-hp" name="empresa_site" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="check">
          <input type="checkbox" name="consentimento" value="sim" aria-invalid={!!erros.consentimento} aria-describedby="e-consent"
            onChange={(e) => e.target.checked && setErros((x) => ({ ...x, consentimento: undefined }))} />
          <span>Concordo que meus dados sejam usados só para responder a este contato, conforme a <Link href="/politica-de-privacidade">Política de Privacidade</Link>.</span>
        </label>
        <span className="err" id="e-consent" style={{ marginTop: -12, marginBottom: 16 }}>{erros.consentimento}</span>
      </fieldset>

      <div className="brief-nav">
        {etapa > 1 && <button type="button" className="btn ghost" onClick={() => { setStatus(""); setEtapa((x) => x - 1); }}>Voltar</button>}
        <button type="submit" className="btn" data-magnetic="0.2">
          {etapa < 3 ? "Continuar" : "Enviar no WhatsApp"} <ArrowRight className="arrow" size={16} aria-hidden />
        </button>
      </div>
      <p className="brief-note">Ao enviar, o WhatsApp abre com as respostas já organizadas. Nenhum dado é armazenado neste site.</p>
    </form>
  );
}
