import { vers } from '../vers'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Devis from '../components/Devis'
import { Container, Ico, Photo, TitreSection, btnClair, btnRouge, photoReelle, type NomPhoto } from '../components/ui'
import { site } from '../config'
import { prestation, type PagePrestation } from './services'
import { aCompleter, montrer, Texte } from '../aCompleter'

function donnees(p: PagePrestation) {
  const url = site.siteUrl + p.chemin
  const faq = p.faq.filter(([, r]) => !aCompleter(r))
  return [
    { '@context': 'https://schema.org', '@type': 'Service', name: p.nom, description: p.description, url, serviceType: p.nom,
      provider: { '@id': `${site.siteUrl}/#garage` }, areaServed: { '@type': 'AdministrativeArea', name: site.adresse.departement } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${site.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: p.nom, item: url }] },
    ...(faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) }] : []),
  ]
}

export default function Prestation({ chemin }: { chemin: string }) {
  const p = prestation(chemin)!
  const appeler = `tel:${site.telephoneLien}`
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-noir text-white">
          <Photo nom={(p.photo ?? p.icone) as NomPhoto} alt={p.nom} prioritaire mention={false} className="absolute inset-0 -z-10 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-noir via-noir/85 to-noir/35" />
          <Container className="flex min-h-[520px] flex-col justify-center gap-6 py-16">
            <nav aria-label="Fil d’Ariane" className="text-[14px] text-white/60"><a href={vers('/')} className="text-white/60 no-underline hover:text-white">Accueil</a> <span aria-hidden="true">/</span> {p.famille} <span aria-hidden="true">/</span> <span className="text-white">{p.nom}</span></nav>
            <h1 className="max-w-[760px] text-[52px] font-bold uppercase leading-[0.92] md:text-[80px]">{p.h1}</h1>
            <p className="max-w-[600px] text-[18px] leading-relaxed text-white/80">{p.accroche}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#devis" className={btnRouge}>Demander un devis</a>
              <a href={appeler} className={btnClair}><Ico nom="telephone" taille={18} />Appeler le garage</a>
            </div>
          </Container>
          {!photoReelle((p.photo ?? p.icone) as NomPhoto) && <span className="absolute bottom-3 right-3 text-[11px] text-white/50">Photo non contractuelle</span>}
        </section>

        <section>
          <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <TitreSection label="Ce que nous prenons en charge" titre={p.nom} />
              <ul className="flex flex-col gap-3">
                {p.interventions.filter(montrer).map((i) => <li key={i} className="flex items-start gap-3 text-[17px]"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rouge text-white"><Ico nom="coche" taille={14} /></span><span><Texte t={i} /></span></li>)}
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <TitreSection label="Déroulement" titre="Étape par étape" />
              <ol className="flex flex-col gap-5">
                {p.deroulement.map(([t, d], n) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-titre text-[44px] font-bold leading-none text-rouge">0{n + 1}</span>
                    <div><p className="font-titre text-[24px] font-bold uppercase leading-tight">{t}</p><p className="text-[16px] leading-relaxed text-gris">{d}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        {/* ── Captures d'écran (ex. l'application Flotto pour les flottes d'entreprise) ── */}
        {p.galerie && (
          <section aria-labelledby="titre-galerie" className="bg-noir text-white">
            <Container className="flex flex-col gap-8 py-16 md:py-24">
              <div className="flex max-w-[760px] flex-col gap-4">
                <h2 id="titre-galerie" className="text-[30px] font-bold uppercase leading-none md:text-[44px]">{p.galerie.titre}</h2>
                <p className="text-[17px] leading-relaxed text-white/75">{p.galerie.texte}</p>
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                {p.galerie.images.filter((i) => i.format === 'ordinateur').map((i) => (
                  <figure key={i.src} className="m-0 flex flex-col gap-2">
                    <img src={vers(i.src)} alt={i.alt} width={1400} height={875} loading="lazy" className="w-full rounded-lg border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.5)]" />
                    <figcaption className="text-[14px] text-white/70">{i.legende}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:mx-auto lg:max-w-[820px]">
                {p.galerie.images.filter((i) => i.format === 'telephone').map((i) => (
                  <figure key={i.src} className="m-0 flex flex-col gap-2">
                    <img src={vers(i.src)} alt={i.alt} width={480} height={1039} loading="lazy" className="w-full rounded-[18px] border-4 border-acier shadow-[0_20px_60px_rgba(0,0,0,0.5)]" />
                    <figcaption className="text-[12px] text-white/70 sm:text-[14px]">{i.legende}</figcaption>
                  </figure>
                ))}
              </div>
              <a href="#devis" className={`${btnRouge} self-start`}>Parler de ma flotte</a>
            </Container>
          </section>
        )}

        {/* ── Forfaits comparés (ex. forfaits entreprises de la page flotte) ── */}
        {p.forfaits && (
          <section aria-labelledby="titre-forfaits">
            <Container className="flex flex-col gap-8 py-16 md:py-24">
              <div id="titre-forfaits"><TitreSection label="Forfaits citadines" titre={p.forfaits.titre} texte={p.forfaits.texte} /></div>
              <ul className="grid gap-3 sm:grid-cols-3">
                {p.forfaits.formules.map((f, n) => (
                  <li key={f.nom} className="flex flex-col gap-1 rounded-lg border-t-4 border-rouge bg-fond p-5">
                    <p className="font-titre text-[28px] font-bold uppercase leading-none">{f.nom}</p>
                    <p className="text-[16px] text-gris">{f.accroche}</p>
                    <p className="pt-2 text-[14px] font-semibold text-rouge">{p.forfaits!.groupes.flatMap((g) => g.lignes).filter((l) => l.inclus[n]).length} prestations incluses</p>
                  </li>
                ))}
              </ul>
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">Prestations incluses dans chaque formule</caption>
                <thead>
                  <tr className="border-b-2 border-noir">
                    <th scope="col" className="py-3 pr-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-gris">Prestation</th>
                    {p.forfaits.formules.map((f, n) => (
                      <th key={f.nom} scope="col" className="w-12 px-1 py-3 text-center font-titre text-[18px] font-bold uppercase sm:w-32 sm:text-[20px]">
                        <span aria-hidden="true" className="sm:hidden">F{n + 1}</span><span className="sr-only sm:not-sr-only">{f.nom}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                {p.forfaits.groupes.map((g) => (
                  <tbody key={g.titre}>
                    <tr><th scope="rowgroup" colSpan={p.forfaits!.formules.length + 1} className="bg-noir px-3 py-2 font-titre text-[17px] font-bold uppercase tracking-wide text-white">{g.titre}</th></tr>
                    {g.lignes.map((l) => (
                      <tr key={l.nom} className="border-b border-ligne">
                        <th scope="row" className="py-3 pr-2 font-normal">
                          <span className="block text-[16px] font-semibold">{l.nom}</span>
                          {l.detail && <span className="block text-[14px] leading-snug text-gris">{l.detail}</span>}
                        </th>
                        {l.inclus.map((ok, n) => (
                          <td key={n} className="px-1 py-3 text-center align-middle">
                            {ok
                              ? <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1E8F47] text-white"><Ico nom="coche" taille={14} /><span className="sr-only">Inclus</span></span>
                              : <span className="text-[18px] text-ligne"><span aria-hidden="true">—</span><span className="sr-only">Non inclus</span></span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[15px] text-gris">{p.forfaits.mention}</p>
                <a href="#devis" className={`${btnRouge} self-start sm:self-auto`}>Demander un devis</a>
              </div>
            </Container>
          </section>
        )}

        <section className="bg-fond">
          <Container className="grid gap-10 py-16 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-4"><TitreSection label="FAQ" titre="Vos questions" /></div>
            <div className="flex flex-col divide-y divide-ligne border-y border-ligne lg:col-span-8">
              {p.faq.filter(([, r]) => montrer(r)).map(([q, r]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold">
                    {q}<span className="text-[26px] text-rouge transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="pt-3 text-[16px] leading-relaxed text-gris"><Texte t={r} /></p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <section>
          <Container className="flex flex-col gap-4 py-12 md:flex-row md:items-center">
            <p className="font-titre text-[24px] font-bold uppercase">Voir aussi</p>
            <div className="flex flex-wrap gap-3">
              {p.liees.map((c) => { const l = prestation(c)!; return <a key={c} href={vers(c)} className="flex items-center gap-2 rounded-md border border-ligne px-4 py-3 font-semibold text-noir no-underline hover:border-rouge"><Ico nom={l.icone} className="text-rouge" />{l.nom}</a> })}
            </div>
          </Container>
        </section>

        <Devis prestationParDefaut={p.nom} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees(p)) }} />
    </>
  )
}
