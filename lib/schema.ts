import { site, areas } from "./siteConfig";

const sameAs = Object.values(site.redes).map((r) => r.url);

export const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "Attorney"],
      "@id": `${site.url}/#escritorio`,
      name: site.marca,
      legalName: site.razaoSocial,
      url: site.url,
      logo: `${site.url}/brand/logo.png`,
      image: `${site.url}/img/dr-nilton-escritorio.jpg`,
      telephone: site.whatsapp.tel,
      areaServed: [{ "@type": "City", name: site.cidade }, { "@type": "AdministrativeArea", name: `${site.regiao}, ${site.uf}` }],
      knowsAbout: areas.map((a) => a.titulo),
      founder: { "@id": `${site.url}/#advogado` },
      employee: { "@id": `${site.url}/#advogado` },
      sameAs,
      description: `Escritório de advocacia em ${site.cidade} e na ${site.regiao}, com ${site.anosDeAtuacao} de atuação em 16 áreas do Direito.`,
      // PENDENTE: "address" (PostalAddress), "email" e "openingHours" quando o cliente informar.
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#advogado`,
      name: site.advogado,
      alternateName: site.nomeCompleto,
      jobTitle: "Advogado",
      identifier: { "@type": "PropertyValue", propertyID: "OAB/RJ", value: "119.061" },
      image: `${site.url}/img/dr-nilton-escritorio.jpg`,
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal Fluminense" },
      worksFor: { "@id": `${site.url}/#escritorio` },
      url: `${site.url}/profissional`,
      sameAs,
    },
    { "@type": "WebSite", "@id": `${site.url}/#site`, url: site.url, name: site.marca, inLanguage: "pt-BR", publisher: { "@id": `${site.url}/#escritorio` } },
  ],
};

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}
