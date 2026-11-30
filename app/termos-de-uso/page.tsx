import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { site, legal } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Termos de uso do site da ${site.razaoSocial}: caráter informativo, ausência de consultoria pelo site e regras de publicidade da OAB.`,
  alternates: { canonical: "/termos-de-uso" },
};

export default function Termos() {
  return (
    <>
      <PageHead crumbs={[{ href: "/termos-de-uso", label: "Termos de Uso" }]} titulo="Termos de Uso" lead="Regras para o uso deste site. Ao navegar por ele, você concorda com os termos abaixo." />
      <section className="section">
        <div className="container legal-prose">
          <div><h2>Caráter informativo</h2><p>{legal.aviso} Os textos explicam temas jurídicos de forma geral e não substituem a análise de um caso concreto por advogado.</p></div>
          <div><h2>Sem relação advogado-cliente pelo site</h2><p>O envio de mensagens pelo formulário ou pelo WhatsApp não cria, por si só, relação de prestação de serviços. A contratação depende de conversa com o Dr. {site.advogado} e de acordo formal entre as partes.</p></div>
          <div><h2>Sem promessa de resultado</h2><p>Em respeito ao Código de Ética e Disciplina da OAB, nenhum conteúdo deste site promete resultado, divulga valores de honorários ou compara o escritório a outros profissionais.</p></div>
          <div><h2>Propriedade intelectual</h2><p>A marca, o monograma, os textos e as imagens deste site pertencem à {site.razaoSocial} ou são usados com autorização. A reprodução depende de autorização prévia.</p></div>
          <div><h2>Links externos</h2><p>Os links para redes sociais e para o WhatsApp levam a serviços de terceiros, com políticas próprias.</p></div>
          <div><h2>Dados pessoais</h2><p>O tratamento de dados segue a <Link className="link" href="/politica-de-privacidade">Política de Privacidade</Link>.</p></div>
          <div><h2>Responsável</h2><p>{site.razaoSocial}. Advogado responsável: {site.nomeCompleto}, {site.oab}.</p></div>
          <p className="faq-note" style={{ textAlign: "left" }}>Última atualização: {legal.atualizacao}.</p>
        </div>
      </section>
    </>
  );
}
