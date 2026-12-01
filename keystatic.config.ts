import { config, fields, collection, singleton } from '@keystatic/core';

const categories = [
  { label: 'Firmy', value: 'firmy' },
  { label: 'Stavby', value: 'stavby' },
  { label: 'Architektura', value: 'architektura' },
  { label: 'Obce a turismus', value: 'obce-turismus' },
  { label: 'Eventy', value: 'eventy' },
  { label: 'Maturitní plesy', value: 'plesy' },
];

const services = [
  { label: 'Foto', value: 'foto' },
  { label: 'Video', value: 'video' },
  { label: 'Dron', value: 'dron' },
];

const storage =
  import.meta.env.PROD || import.meta.env.PUBLIC_KEYSTATIC_STORAGE === 'github'
    ? {
        kind: 'github' as const,
        repo: { owner: 'fotovideodronem', name: 'minkacreative' },
      }
    : { kind: 'local' as const };

export default config({
  storage,
  ui: {
    brand: {
      name: 'Minka Creative CMS',
    },
    navigation: {
      'Média a portfolio': ['media', 'projects', 'testimonials', 'faqs'],
      'Stránky webu': [
        'homePage',
        'servicesOverviewPage',
        'servicePages',
        'aboutPage',
        'pageCopy',
        'privacyPage',
      ],
      Nastavení: ['siteSettings'],
    },
  },
  collections: {
    media: collection({
      label: 'Knihovna médií',
      slugField: 'title',
      path: 'src/content/media/*',
      columns: ['title', 'kind', 'category'],
      schema: {
        title: fields.slug({ name: { label: 'Název média' } }),
        kind: fields.select({
          label: 'Typ média',
          options: [
            { label: 'Fotografie / obrázek', value: 'image' },
            { label: 'Video (odkaz)', value: 'video' },
          ],
          defaultValue: 'image',
        }),
        category: fields.select({
          label: 'Kategorie',
          options: [
            { label: 'Úvodní stránka', value: 'home' },
            { label: 'Služby', value: 'services' },
            { label: 'Portfolio', value: 'portfolio' },
            { label: 'O mně', value: 'about' },
            { label: 'Loga klientů', value: 'logos' },
            { label: 'Ostatní', value: 'other' },
          ],
          defaultValue: 'other',
        }),
        image: fields.image({
          label: 'Obrázek nebo náhled videa',
          description:
            'Soubor se uloží do složky src/assets/media/ v repozitáři. Astro při buildu vytvoří optimalizované varianty WebP a AVIF.',
          directory: 'src/assets/media',
          publicPath: '/src/assets/media/',
          validation: { isRequired: true },
        }),
        videoUrl: fields.url({
          label: 'Odkaz na video',
          description:
            'Vlož odkaz na YouTube, Vimeo nebo Bunny Stream (případně přímé MP4). Video zůstává u poskytovatele, nenahrává se do repozitáře.',
        }),
        alt: fields.text({ label: 'Alternativní text (alt)' }),
        caption: fields.text({ label: 'Popisek', multiline: true }),
        description: fields.text({ label: 'Popis média', multiline: true }),
        credit: fields.text({ label: 'Autor / zdroj' }),
        tags: fields.array(fields.text({ label: 'Štítek' }), {
          label: 'Kategorie a štítky',
          itemLabel: (props) => props.value || 'Štítek',
        }),
        seoTitle: fields.text({ label: 'SEO titulek média' }),
        seoDescription: fields.text({
          label: 'SEO popis média',
          multiline: true,
        }),
        videoDuration: fields.text({ label: 'Délka videa' }),
      },
    }),

    projects: collection({
      label: 'Portfolio projekty',
      slugField: 'title',
      path: 'src/content/projects/*',
      previewUrl: '/portfolio/{slug}/',
      format: { contentField: 'body' },
      columns: ['title', 'year', 'featured'],
      schema: {
        title: fields.slug({ name: { label: 'Název projektu' } }),
        client: fields.text({ label: 'Klient' }),
        showClientName: fields.checkbox({ label: 'Zobrazit jméno klienta' }),
        relationship: fields.select({
          label: 'Vztah k zakázce',
          options: [
            { label: 'Přímý klient', value: 'direct' },
            { label: 'Subdodávka', value: 'subcontract' },
            { label: 'Zprostředkováno', value: 'brokered' },
          ],
          defaultValue: 'direct',
        }),
        year: fields.number({ label: 'Rok realizace' }),
        location: fields.text({ label: 'Místo' }),
        region: fields.text({ label: 'Kraj / oblast' }),
        categories: fields.multiselect({ label: 'Kategorie', options: categories }),
        services: fields.multiselect({ label: 'Služby', options: services }),
        summary: fields.text({ label: 'Krátké shrnutí', multiline: true }),
        brief: fields.text({ label: 'Zadání', multiline: true }),
        result: fields.text({ label: 'Výsledek', multiline: true }),
        coverMedia: fields.relationship({
          label: 'Hlavní obrázek z knihovny',
          collection: 'media',
        }),
        galleryMedia: fields.multiRelationship({
          label: 'Galerie z knihovny',
          collection: 'media',
        }),
        videoMedia: fields.relationship({
          label: 'Video z knihovny',
          collection: 'media',
        }),
        cover: fields.image({
          label: 'Hlavní fotografie (starší projekt)',
          directory: 'src/assets/projects',
          publicPath: '/src/assets/projects/',
          validation: { isRequired: false },
        }),
        coverAlt: fields.text({ label: 'Popis hlavní fotografie (alt)' }),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: 'Fotografie',
              directory: 'src/assets/projects',
              publicPath: '/src/assets/projects/',
            }),
            alt: fields.text({ label: 'Popis fotografie (alt)' }),
            caption: fields.text({ label: 'Popisek' }),
          }),
          {
            label: 'Galerie (starší projekt)',
            itemLabel: (props) => props.fields.alt.value || 'Fotografie',
          }
        ),
        videoUrl: fields.url({ label: 'Odkaz na video (starší projekt)' }),
        videoPoster: fields.image({
          label: 'Náhled videa (starší projekt)',
          directory: 'src/assets/projects',
          publicPath: '/src/assets/projects/',
          validation: { isRequired: false },
        }),
        videoPosterAlt: fields.text({ label: 'Popis náhledu videa (alt)' }),
        videoTitle: fields.text({ label: 'Název videa' }),
        videoDuration: fields.text({ label: 'Délka videa' }),
        testimonialRef: fields.relationship({
          label: 'Propojená reference ze seznamu',
          description: 'Volitelně vyber referenci z kolekce Reference (má přednost před vnořenou citací níže).',
          collection: 'testimonials',
        }),
        testimonial: fields.object(
          {
            quote: fields.text({ label: 'Citace klienta', multiline: true }),
            author: fields.text({ label: 'Autor citace' }),
            company: fields.text({ label: 'Firma' }),
            published: fields.checkbox({ label: 'Schváleno ke zveřejnění' }),
          },
          { label: 'Reference přímo u projektu' }
        ),
        featured: fields.checkbox({ label: 'Zobrazit jako vybraný projekt' }),
        order: fields.number({ label: 'Pořadí' }),
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        body: fields.markdoc({ label: 'Popis projektu' }),
      },
    }),

    servicePages: collection({
      label: 'Stránky služeb a oborů',
      slugField: 'pageKey',
      path: 'src/content/service-pages/*',
      columns: ['heading', 'pageKey'],
      schema: {
        pageKey: fields.slug({
          name: {
            label: 'URL klíč stránky (např. sluzby-foto, pro-firmy, stavebni-fotoreporty)',
          },
        }),
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        eyebrow: fields.text({ label: 'Štítek nad nadpisem (eyebrow)' }),
        heading: fields.text({ label: 'Hlavní nadpis (H1)' }),
        lead: fields.text({ label: 'Úvodní perex', multiline: true }),
        summary: fields.text({ label: 'Úvodní souhrn (50–80 slov pro SEO a AI)', multiline: true }),
        heroMedia: fields.relationship({
          label: 'Hlavní fotografie stránky (z knihovny médií)',
          collection: 'media',
        }),
        specs: fields.array(
          fields.object({
            label: fields.text({ label: 'Název parametru (např. Orientační cena, Dodání)' }),
            value: fields.text({ label: 'Hodnota' }),
            isPlaceholder: fields.checkbox({
              label: 'Označit jako zástupný údaj (čárkovaný rámeček)',
            }),
          }),
          {
            label: 'Rychlé parametry pod úvodem',
            itemLabel: (props) =>
              `${props.fields.label.value || 'Parametr'}: ${props.fields.value.value || ''}`,
          }
        ),
        benefitsHeading: fields.text({ label: 'Nadpis sekce přínosů' }),
        benefitsLead: fields.text({ label: 'Úvod sekce přínosů', multiline: true }),
        benefits: fields.array(
          fields.object({
            title: fields.text({ label: 'Název přínosu' }),
            description: fields.text({ label: 'Popis přínosu', multiline: true }),
          }),
          {
            label: 'Přínosy / co je součástí',
            itemLabel: (props) => props.fields.title.value || 'Přínos',
          }
        ),
        galleryHeading: fields.text({ label: 'Nadpis fotogalerie' }),
        galleryLead: fields.text({ label: 'Úvod fotogalerie', multiline: true }),
        galleryMedia: fields.multiRelationship({
          label: 'Fotogalerie stránky (z knihovny médií)',
          collection: 'media',
        }),
        videoMedia: fields.relationship({
          label: 'Video ukázka služby (z knihovny médií)',
          collection: 'media',
        }),
        processHeading: fields.text({ label: 'Nadpis sekce postupu' }),
        processLead: fields.text({ label: 'Úvod sekce postupu', multiline: true }),
        processSteps: fields.array(
          fields.object({
            title: fields.text({ label: 'Název kroku' }),
            description: fields.text({ label: 'Popis kroku', multiline: true }),
          }),
          {
            label: 'Kroky spolupráce',
            itemLabel: (props) => props.fields.title.value || 'Krok',
          }
        ),
        projectsHeading: fields.text({ label: 'Nadpis souvisejících projektů' }),
        projectsLead: fields.text({ label: 'Úvod souvisejících projektů', multiline: true }),
        relatedProjects: fields.multiRelationship({
          label: 'Související projekty z portfolia',
          collection: 'projects',
        }),
        faqHeading: fields.text({ label: 'Nadpis FAQ sekce' }),
        faqLead: fields.text({ label: 'Úvod FAQ sekce', multiline: true }),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: 'Otázka' }),
            answer: fields.text({ label: 'Odpověď', multiline: true }),
          }),
          {
            label: 'Časté otázky ke službě',
            itemLabel: (props) => props.fields.question.value || 'Otázka',
          }
        ),
        ctaHeading: fields.text({ label: 'Nadpis závěrečné výzvy (CTA)' }),
        ctaSummary: fields.text({ label: 'Text závěrečné výzvy (CTA)', multiline: true }),
      },
    }),

    pageCopy: collection({
      label: 'Ostatní stránky (hlavičky a SEO)',
      slugField: 'pageKey',
      path: 'src/content/page-copy/*',
      columns: ['pageKey', 'heading'],
      schema: {
        pageKey: fields.slug({ name: { label: 'Klíč stránky / URL' } }),
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        eyebrow: fields.text({ label: 'Štítek nad nadpisem (eyebrow)' }),
        heading: fields.text({ label: 'Hlavní nadpis stránky' }),
        lead: fields.text({ label: 'Úvodní text', multiline: true }),
      },
    }),

    testimonials: collection({
      label: 'Reference',
      slugField: 'title',
      path: 'src/content/testimonials/*',
      columns: ['author', 'company', 'published'],
      schema: {
        title: fields.slug({ name: { label: 'Interní klíč reference' } }),
        author: fields.text({ label: 'Jméno autora' }),
        company: fields.text({ label: 'Firma / organizace' }),
        quote: fields.text({ label: 'Text reference', multiline: true }),
        projectHref: fields.text({ label: 'Odkaz na projekt (volitelný)' }),
        published: fields.checkbox({ label: 'Schváleno ke zveřejnění' }),
        order: fields.number({ label: 'Pořadí' }),
      },
    }),

    faqs: collection({
      label: 'Časté dotazy (/faq/)',
      slugField: 'title',
      path: 'src/content/faqs/*',
      columns: ['question', 'order'],
      schema: {
        title: fields.slug({ name: { label: 'Interní klíč otázky' } }),
        question: fields.text({ label: 'Otázka' }),
        answer: fields.text({ label: 'Odpověď', multiline: true }),
        order: fields.number({ label: 'Pořadí' }),
      },
    }),
  },

  singletons: {
    homePage: singleton({
      label: 'Titulní stránka (/)',
      path: 'src/content/home-page',
      previewUrl: '/',
      format: { data: 'json' },
      schema: {
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        hero: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek nad nadpisem' }),
            heading: fields.text({ label: 'Hlavní nadpis (H1)' }),
            lead: fields.text({ label: 'Krátká úvodní věta', multiline: true }),
            media: fields.relationship({
              label: 'Hlavní fotka / poster videa (z knihovny médií)',
              collection: 'media',
            }),
            videoUrl: fields.url({
              label: 'Hero video smyčka (volitelné MP4 URL)',
              description:
                'Krátká smyčka 6–10 s bez zvuku (do ~4 MB, např. z R2/CDN nebo /video/hero.mp4). Načte se až po zobrazení posteru.',
            }),
            primaryCtaLabel: fields.text({ label: 'Text hlavního tlačítka' }),
            primaryCtaHref: fields.text({ label: 'Odkaz hlavního tlačítka' }),
            secondaryCtaLabel: fields.text({ label: 'Text druhého tlačítka' }),
            secondaryCtaHref: fields.text({ label: 'Odkaz druhého tlačítka' }),
          },
          { label: '1. Hero sekce' }
        ),
        intro: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek' }),
            heading: fields.text({ label: 'Nadpis souhrnu' }),
            text: fields.text({ label: 'Text souhrnu (50–80 slov)', multiline: true }),
            trustFacts: fields.array(
              fields.object({
                label: fields.text({ label: 'Název (např. Zkušenosti)' }),
                value: fields.text({ label: 'Hodnota' }),
              }),
              {
                label: 'Fakta důvěry vedle souhrnu',
                itemLabel: (props) =>
                  `${props.fields.label.value || 'Fakt'}: ${props.fields.value.value || ''}`,
              }
            ),
          },
          { label: '2. Úvodní souhrn a fakta důvěry' }
        ),
        services: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek sekce' }),
            heading: fields.text({ label: 'Nadpis sekce služeb' }),
            lead: fields.text({ label: 'Úvodní text sekce služeb', multiline: true }),
            items: fields.array(
              fields.object({
                eyebrow: fields.text({ label: 'Štítek (Foto / Video / Dron)' }),
                title: fields.text({ label: 'Název služby' }),
                summary: fields.text({ label: 'Krátký popis', multiline: true }),
                href: fields.text({ label: 'Cílová URL (např. /sluzby/foto/)' }),
                priceNote: fields.text({ label: 'Orientační cena od' }),
                media: fields.relationship({
                  label: 'Obrázek karty z knihovny médií',
                  collection: 'media',
                }),
              }),
              {
                label: 'Hlavní pilíře služeb (3 karty)',
                itemLabel: (props) => props.fields.title.value || 'Služba',
              }
            ),
          },
          { label: '3. Hlavní služby' }
        ),
        portfolio: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek' }),
            heading: fields.text({ label: 'Nadpis vybraných realizací' }),
            lead: fields.text({ label: 'Úvodní text', multiline: true }),
          },
          { label: '4. Vybrané projekty z portfolia' }
        ),
        fullBleed: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek' }),
            heading: fields.text({ label: 'Nadpis přes fotografii' }),
            summary: fields.text({ label: 'Krátký text přes fotografii', multiline: true }),
            media: fields.relationship({
              label: 'Celošířková fotografie z knihovny médií',
              collection: 'media',
            }),
            ctaLabel: fields.text({ label: 'Text tlačítka' }),
            ctaHref: fields.text({ label: 'Odkaz tlačítka' }),
          },
          { label: '5. Celošířková sekce' }
        ),
        video: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek' }),
            heading: fields.text({ label: 'Nadpis video sekce' }),
            lead: fields.text({ label: 'Úvodní text video sekce', multiline: true }),
            media: fields.relationship({
              label: 'Video z knihovny médií (typ Video)',
              collection: 'media',
            }),
          },
          { label: '6. Video ukázka' }
        ),
        gallery: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek' }),
            heading: fields.text({ label: 'Nadpis galerie' }),
            lead: fields.text({ label: 'Úvodní text galerie', multiline: true }),
            media: fields.multiRelationship({
              label: 'Vybrané fotografie do galerie (z knihovny médií)',
              collection: 'media',
            }),
          },
          { label: '7. Výběr fotografií (Masonry)' }
        ),
        testimonials: fields.object(
          {
            eyebrow: fields.text({ label: 'Štítek' }),
            heading: fields.text({ label: 'Nadpis referencí' }),
            lead: fields.text({ label: 'Úvodní text referencí', multiline: true }),
          },
          { label: '8. Reference klientů' }
        ),
        cta: fields.object(
          {
            heading: fields.text({ label: 'Nadpis závěrečného CTA (volitelně přepíše výchozí)' }),
            summary: fields.text({ label: 'Text závěrečného CTA (volitelně přepíše výchozí)', multiline: true }),
          },
          { label: '9. Závěrečné CTA' }
        ),
      },
    }),

    servicesOverviewPage: singleton({
      label: 'Přehled služeb (/sluzby/)',
      path: 'src/content/services-overview',
      previewUrl: '/sluzby/',
      format: { data: 'json' },
      schema: {
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        eyebrow: fields.text({ label: 'Štítek nad nadpisem' }),
        heading: fields.text({ label: 'Hlavní nadpis (H1)' }),
        lead: fields.text({ label: 'Úvodní text', multiline: true }),
        coreServices: fields.array(
          fields.object({
            title: fields.text({ label: 'Název služby' }),
            summary: fields.text({ label: 'Popis', multiline: true }),
            href: fields.text({ label: 'Odkaz' }),
            media: fields.relationship({
              label: 'Obrázek z knihovny médií',
              collection: 'media',
            }),
          }),
          {
            label: 'Hlavní služby (Foto, Video, Dron)',
            itemLabel: (props) => props.fields.title.value || 'Služba',
          }
        ),
        segmentsEyebrow: fields.text({ label: 'Štítek sekce oborů' }),
        segmentsHeading: fields.text({ label: 'Nadpis sekce oborů' }),
        segmentServices: fields.array(
          fields.object({
            title: fields.text({ label: 'Název řešení' }),
            summary: fields.text({ label: 'Popis', multiline: true }),
            href: fields.text({ label: 'Odkaz' }),
            media: fields.relationship({
              label: 'Obrázek z knihovny médií',
              collection: 'media',
            }),
          }),
          {
            label: 'Řešení podle oboru / projektu',
            itemLabel: (props) => props.fields.title.value || 'Obor',
          }
        ),
        ctaHeading: fields.text({ label: 'Nadpis závěrečné výzvy (CTA)' }),
        ctaSummary: fields.text({ label: 'Text závěrečné výzvy (CTA)', multiline: true }),
      },
    }),

    aboutPage: singleton({
      label: 'Stránka O mně (/o-mne/)',
      path: 'src/content/about-page',
      previewUrl: '/o-mne/',
      format: { data: 'json' },
      schema: {
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        eyebrow: fields.text({ label: 'Štítek nad nadpisem' }),
        heading: fields.text({ label: 'Hlavní nadpis (H1)' }),
        lead: fields.text({ label: 'Úvodní perex', multiline: true }),
        paragraphs: fields.array(
          fields.text({ label: 'Odstavec textu', multiline: true }),
          {
            label: 'Další odstavce o mně',
            itemLabel: (props) => props.value?.slice(0, 48) || 'Odstavec',
          }
        ),
        portraitMedia: fields.relationship({
          label: 'Portrétní fotografie z knihovny médií',
          collection: 'media',
        }),
        processEyebrow: fields.text({ label: 'Štítek sekce postupu' }),
        processHeading: fields.text({ label: 'Nadpis sekce postupu' }),
        processLead: fields.text({ label: 'Úvod sekce postupu', multiline: true }),
        processSteps: fields.array(
          fields.object({
            title: fields.text({ label: 'Název kroku' }),
            description: fields.text({ label: 'Popis kroku', multiline: true }),
          }),
          {
            label: 'Kroky spolupráce',
            itemLabel: (props) => props.fields.title.value || 'Krok',
          }
        ),
        ctaHeading: fields.text({ label: 'Nadpis závěrečné výzvy (CTA)' }),
        ctaSummary: fields.text({ label: 'Text závěrečné výzvy (CTA)', multiline: true }),
      },
    }),

    privacyPage: singleton({
      label: 'Ochrana osobních údajů',
      path: 'src/content/privacy-page',
      previewUrl: '/ochrana-osobnich-udaju/',
      format: { data: 'json' },
      schema: {
        seoTitle: fields.text({ label: 'SEO titulek' }),
        seoDescription: fields.text({ label: 'SEO popis', multiline: true }),
        eyebrow: fields.text({ label: 'Štítek nad nadpisem' }),
        heading: fields.text({ label: 'Hlavní nadpis (H1)' }),
        lead: fields.text({ label: 'Úvodní věta', multiline: true }),
        sections: fields.array(
          fields.object({
            heading: fields.text({ label: 'Nadpis odstavce' }),
            body: fields.text({ label: 'Text', multiline: true }),
          }),
          {
            label: 'Sekce zásad ochrany osobních údajů',
            itemLabel: (props) => props.fields.heading.value || 'Sekce',
          }
        ),
      },
    }),

    siteSettings: singleton({
      label: 'Kontakty a globální nastavení',
      path: 'src/content/site-settings',
      format: { data: 'json' },
      schema: {
        contact: fields.object(
          {
            phoneDisplay: fields.text({ label: 'Telefon' }),
            phoneHref: fields.text({ label: 'Odkaz na telefon (tel:...)' }),
            email: fields.text({ label: 'E-mail' }),
            ico: fields.text({ label: 'IČO' }),
            serviceArea: fields.text({ label: 'Hlavní oblast působení' }),
            secondaryArea: fields.text({ label: 'Další oblast působení' }),
          },
          { label: 'Kontaktní údaje' }
        ),
        socialLinks: fields.array(
          fields.object({
            id: fields.select({
              label: 'Síť',
              options: [
                { label: 'Instagram', value: 'instagram' },
                { label: 'Facebook', value: 'facebook' },
                { label: 'YouTube', value: 'youtube' },
                { label: 'LinkedIn', value: 'linkedin' },
              ],
              defaultValue: 'instagram',
            }),
            label: fields.text({ label: 'Název odkazu' }),
            url: fields.text({ label: 'Adresa profilu' }),
          }),
          {
            label: 'Sociální sítě',
            itemLabel: (props) => props.fields.label.value || 'Síť',
          }
        ),
        clientLogos: fields.array(
          fields.object({
            name: fields.text({ label: 'Název firmy' }),
            media: fields.relationship({
              label: 'Logo z knihovny médií',
              collection: 'media',
            }),
            alt: fields.text({ label: 'Popis loga (alt)' }),
          }),
          {
            label: 'Loga spolupracujících firem',
            itemLabel: (props) => props.fields.name.value || 'Logo',
          }
        ),
        ctaDefaults: fields.object(
          {
            eyebrow: fields.text({ label: 'Výchozí štítek CTA pásu' }),
            heading: fields.text({ label: 'Výchozí nadpis CTA pásu' }),
            summary: fields.text({ label: 'Výchozí text CTA pásu', multiline: true }),
            ctaLabel: fields.text({ label: 'Výchozí text tlačítka' }),
          },
          { label: 'Výchozí výzva k akci (spodní CTA pás na stránkách)' }
        ),
        form: fields.object(
          {
            endpoint: fields.text({ label: 'Endpoint formuláře (Formspree)' }),
            successUrl: fields.text({ label: 'Stránka po odeslání (např. /dekuji/)' }),
          },
          { label: 'Kontaktní formulář' }
        ),
        analytics: fields.object(
          {
            provider: fields.select({
              label: 'Poskytovatel analytiky',
              options: [
                { label: 'Vypnuto', value: 'none' },
                { label: 'Plausible', value: 'plausible' },
                { label: 'Umami', value: 'umami' },
              ],
              defaultValue: 'none',
            }),
            scriptUrl: fields.text({ label: 'URL skriptu analytiky' }),
            siteId: fields.text({ label: 'Doména / ID webu pro analytiku' }),
          },
          { label: 'Měření návštěvnosti (analytika)' }
        ),
      },
    }),
  },
});
