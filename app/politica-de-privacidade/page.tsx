import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { site, legal } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Como a ${site.razaoSocial} trata os dados pessoais enviados pelo site, nos termos da LGPD (Lei 13.709/2018).`,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function Privacidade() {
  return (
    <>
      <PageHead crumbs={[{ href: "/politica-de-privacidade", label: "Política de Privacidade" }]} titulo="Política de Privacidade" lead="Como tratamos os dados que você envia por este site, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018)." />
      <section className="section">
        <div className="container legal-prose">
          <div><h2>Quem é o controlador</h2><p>{site.razaoSocial}, sob responsabilidade do advogado {site.nomeCompleto}, {site.oab}. Contato para assuntos de dados pessoais: WhatsApp {site.whatsapp.exibicao}.</p></div>
          <div><h2>Quais dados coletamos</h2><p>Nome, e-mail, o assunto escolhido e o conteúdo da mensagem que você escreve no formulário de contato. O site não usa cookies de publicidade, ferramentas de rastreamento de terceiros nem gravação de navegação.</p></div>
          <div><h2>Para que usamos e com qual base legal</h2><p>Exclusivamente para responder ao seu contato (consentimento, art. 7º, I, da LGPD) e, se você contratar o escritório, para prestar o serviço jurídico (execução de contrato, art. 7º, V). Não vendemos nem compartilhamos dados com terceiros para fins comerciais.</p></div>
          <div><h2>Como o envio funciona</h2><p>O formulário não guarda dados em servidor: ao enviar, a mensagem é aberta no WhatsApp do escritório, e o tratamento passa a seguir também a política do WhatsApp. Informações cobertas pelo sigilo profissional são tratadas conforme o Estatuto da Advocacia (Lei 8.906/1994).</p></div>
          <div><h2>Por quanto tempo guardamos</h2><p>Pelo tempo necessário para responder ao contato ou, havendo contratação, pelos prazos exigidos pela legislação e pelas normas da OAB.</p></div>
          <div>
            <h2>Seus direitos</h2>
            <p>Você pode, a qualquer momento e sem custo:</p>
            <ul><li>confirmar se tratamos seus dados e acessá-los;</li><li>corrigir dados incompletos ou desatualizados;</li><li>pedir a eliminação dos dados tratados com base no consentimento;</li><li>revogar o consentimento.</li></ul>
            <p>Basta pedir pelo WhatsApp {site.whatsapp.exibicao}.</p>
          </div>
          <p className="faq-note" style={{ textAlign: "left" }}>Última atualização: {legal.atualizacao}.</p>
        </div>
      </section>
    </>
  );
}
