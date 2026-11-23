// Weekly briefings. To add a new one: copy a block, fill both languages, put it FIRST in the array.
// Rules we follow (shown to readers): every claim links to a source; each post states how solid the evidence is:
//   confidence.level = 'verified' (primary source), 'reported' (credible press, not confirmed by the company/regulator),
//                      'mixed'    (studies disagree) — and `note` says exactly what is and isn't confirmed.
// The build checks that en and sq have the same structure.

export const POSTS = [
  {
    date: '2026-11-23',
    minutes: 4,
    sources: [
      { t: 'Google Ads Editor 2.14 — release notes (Google Ads Editor Help)', u: 'https://support.google.com/google-ads/editor/answer/18835571?hl=en' },
      { t: 'Search Engine Land — Google Ads Editor 2.14 rolls out with AI Max defaults', u: 'https://searchengineland.com/google-ads-editor-2-14-rolls-out-with-ai-max-defaults-and-new-retention-controls-501674' },
      { t: 'PPC Land — Editor 2.14 turns on AI Max by default for new Search campaigns', u: 'https://ppc.land/google-ads-editor-2-14-turns-on-ai-max-by-default-for-new-search-campaigns/' },
      { t: 'PPC Land — Meta removes ad placement controls as bid cuts get capped at 90%', u: 'https://ppc.land/meta-removes-ad-placement-controls-as-bid-cuts-get-capped-at-90/' },
      { t: 'Social Media Today — Meta offers updated ad placement control guidance', u: 'https://www.socialmediatoday.com/news/meta-offers-updated-ad-placement-control-guidance/832791/' },
    ],
    en: {
      slug: 'google-turned-the-autopilot-on',
      tag: 'Advertising',
      title: 'Google just turned the autopilot on by default',
      summary: 'New Search campaigns now start with AI Max, text automation and Final URL expansion switched on. Here is what that changes, and how we would handle it for three very different businesses.',
      confidence: {
        level: 'verified',
        note: 'The Google change is confirmed by Google’s own Editor help page. The Meta placement-control changes are reported by trade press and not announced by Meta, so we treat them as a trend, not a fact about your account.',
      },
      changed: [
        'In Google Ads Editor 2.14, AI Max, text asset automation and Final URL expansion are now on by default when you create a new Search campaign (Google’s Editor help).',
        'Final URL expansion can send people to pages you did not choose, and when it is on, pinned headlines are not respected (PPC Land’s reading of Google’s guide).',
        'Trade press reads the notes as not switching on existing campaigns. They do not say whether the same default applies when campaigns are created in the web interface, through the API or by spreadsheet import.',
        'On Meta, placement controls have been narrowing for about 18 months. Recent reports say more campaign types lost them; Meta has not announced a general removal.',
      ],
      scenariosIntro: 'Same news, three different plans — because the right response depends on what a click is worth to you.',
      scenarios: [
        {
          t: 'An online shop with a large catalogue',
          situation: 'More automation can surface more products, but it can also send traffic to low-margin, out-of-stock or irrelevant pages.',
          plan: [
            'Run AI Max as a ring-fenced test on a share of the budget, next to a control campaign.',
            'Fence off URLs that must not receive traffic: out of stock, low margin, legal and account pages.',
            'Judge it on profit per order for two to four weeks, not on clicks or platform ROAS, before widening.',
          ],
        },
        {
          t: 'A B2B company that lives on qualified leads',
          situation: 'Broader matching can inflate cheap, low-quality form fills while the pipeline stays empty.',
          plan: [
            'Feed real outcomes back from the CRM, so the system learns from sales-accepted leads rather than every submission.',
            'Review search terms weekly and keep the negative list alive.',
            'Report cost per qualified opportunity, and stop any setting that cannot be tied to one.',
          ],
        },
        {
          t: 'A brand with legal or compliance wording',
          situation: 'If a pinned headline carries a disclaimer or a regulated claim, “not respected” is a risk, not a detail.',
          plan: [
            'Switch Final URL expansion off for those campaigns and keep the pinned headlines.',
            'Audit live ads on a fixed schedule and keep a written record of what was approved.',
            'Treat any new default as a decision to be made, not a setting to be inherited.',
          ],
        },
      ],
      bottom: 'Defaults are decisions someone else made for you. At Grow Base every new campaign gets a settings review before launch, and every automation gets tested against a control before it gets more budget.',
    },
    sq: {
      slug: 'google-e-ka-aktivizuar-autopilotin',
      tag: 'Reklamim',
      title: 'Google e aktivizoi autopilotin si parazgjedhje',
      summary: 'Fushatat e reja në Search tani nisin me AI Max, automatizim teksti dhe zgjerim të Final URL të aktivizuar. Ja çfarë ndryshon dhe si do ta trajtonim për tri biznese shumë të ndryshme.',
      confidence: {
        level: 'verified',
        note: 'Ndryshimi i Google është konfirmuar nga faqja zyrtare e ndihmës së Google Ads Editor. Ndryshimet e Meta për kontrollin e vendosjeve raportohen nga mediat e specializuara dhe nuk janë shpallur nga Meta, ndaj i trajtojmë si prirje, jo si fakt për llogarinë tuaj.',
      },
      changed: [
        'Në Google Ads Editor 2.14, AI Max, automatizimi i teksteve dhe zgjerimi i Final URL janë të aktivizuara si parazgjedhje kur krijoni një fushatë të re Search (ndihma e Google Editor).',
        'Zgjerimi i Final URL mund t’i çojë njerëzit në faqe që nuk i keni zgjedhur ju, dhe kur është i aktivizuar, titujt e fiksuar nuk respektohen (leximi i PPC Land i udhëzuesit të Google).',
        'Mediat e specializuara e lexojnë njoftimin si pa aktivizim në fushatat ekzistuese. Nuk thuhet nëse e njëjta parazgjedhje vlen kur fushatat krijohen në ndërfaqen web, përmes API-së ose me import tabele.',
        'Te Meta, kontrolli i vendosjeve po ngushtohet prej rreth 18 muajsh. Raporte të fundit thonë se më shumë lloje fushatash e humbën; Meta nuk ka shpallur heqje të përgjithshme.',
      ],
      scenariosIntro: 'I njëjti lajm, tri plane të ndryshme — sepse përgjigjja e duhur varet nga vlera që ka për ju një klikim.',
      scenarios: [
        {
          t: 'Një dyqan online me katalog të madh',
          situation: 'Më shumë automatizim mund të nxjerrë në pah më shumë produkte, por mund t’i çojë vizitorët edhe te faqe me marzh të ulët, pa stok ose pa lidhje.',
          plan: [
            'E nisim AI Max si test të izoluar me një pjesë të buxhetit, krah një fushate kontrolli.',
            'Mbyllim URL-të që nuk duhet të marrin trafik: pa stok, me marzh të ulët, faqe ligjore dhe llogarie.',
            'E vlerësojmë për dy deri në katër javë me fitimin për porosi, jo me klikime apo ROAS të platformës, para se ta zgjerojmë.',
          ],
        },
        {
          t: 'Një kompani B2B që jeton nga lead-et e kualifikuara',
          situation: 'Përputhja më e gjerë mund të fryjë plotësime të lira e me cilësi të ulët formularësh, ndërkohë që pipeline mbetet bosh.',
          plan: [
            'I kthejmë rezultatet reale nga CRM, që sistemi të mësojë nga lead-et e pranuara nga shitjet dhe jo nga çdo dërgesë.',
            'Shqyrtojmë çdo javë termat e kërkimit dhe e mbajmë gjallë listën e përjashtimeve.',
            'Raportojmë koston për mundësi të kualifikuar dhe ndalojmë çdo cilësim që nuk lidhet me të.',
          ],
        },
        {
          t: 'Një markë me formulime ligjore ose rregullatore',
          situation: 'Nëse një titull i fiksuar mban një njoftim ligjor ose pretendim të rregulluar, “nuk respektohet” është rrezik, jo detaj.',
          plan: [
            'E çaktivizojmë zgjerimin e Final URL për ato fushata dhe i mbajmë titujt e fiksuar.',
            'Auditojmë reklamat aktive sipas një kalendari të caktuar dhe mbajmë shënim me shkrim të asaj që është miratuar.',
            'Çdo parazgjedhje të re e trajtojmë si vendim që merret, jo si cilësim që trashëgohet.',
          ],
        },
      ],
      bottom: 'Parazgjedhjet janë vendime që dikush tjetër i ka marrë për ju. Te Grow Base çdo fushatë e re kalon një rishikim cilësimesh para nisjes, dhe çdo automatizim testohet kundrejt një kontrolli para se të marrë më shumë buxhet.',
    },
  },

  {
    date: '2026-11-23',
    minutes: 4,
    sources: [
      { t: 'Conductor — The impact of Google’s AI Overviews on organic traffic', u: 'https://www.conductor.com/blog/ai-overviews-impact/' },
      { t: 'Seer Interactive — research on AI Overviews and organic CTR (via eMarketer)', u: 'https://www.seerinteractive.com/news/seer-interactive-research-in-emarketer-analysis-of-ai-overviews-impact' },
      { t: 'Mediaweek — Google’s AI Overviews linked to sharp CTR declines, say SEO experts', u: 'https://www.mediaweek.com.au/googles-ai-overviews-linked-to-sharp-ctr-declines-say-seo-experts' },
      { t: 'Neil Patel — AI Overviews and organic visibility', u: 'https://neilpatel.com/marketing-stats/ai-overviews-organic-visibility/' },
      { t: 'Parse.ly — Navigating the new search landscape', u: 'https://www.parse.ly/ai-overviews-search-traffic/' },
    ],
    en: {
      slug: 'ai-answers-first-what-is-a-click-worth',
      tag: 'Search & content',
      title: 'When AI answers first, what is a click worth?',
      summary: 'Studies agree that clicks fall when an AI summary appears, but they disagree on by how much. What matters is which of your searches are exposed, and what you measure instead.',
      confidence: {
        level: 'mixed',
        note: 'The figures come from different studies with different methods, so we show them as a range, not a verdict. None of them is a measurement of your own site.',
      },
      changed: [
        'Reported click-through declines vary widely: about a third for top-ranking pages in one study, up to around 70% where AI Overviews appear in another, and as much as 89% for some publishers.',
        'The losses concentrate in informational, non-branded searches. Branded searches hold up better.',
        'Visible traffic and revenue do not always move together: some analysts argue that lost clicks are often low-intent, so revenue can hold while sessions fall.',
        'Weekly industry roundups also report a Google core update rolling out since 10 November. Check Google’s Search Status Dashboard before drawing conclusions about any dip.',
      ],
      scenariosIntro: 'The same shift hits a content brand, a B2B firm and a neighbourhood business in completely different ways.',
      scenarios: [
        {
          t: 'A brand whose blog drives awareness',
          situation: 'Informational articles are the most exposed pages, and they were never the ones that paid the bills directly.',
          plan: [
            'Split reporting into informational, branded and commercial queries, so one blended number stops hiding the picture.',
            'Move effort to content a summary cannot replace: original data, honest comparisons, tools and real experience.',
            'Build channels you own — email and community — so reach does not depend on renting attention.',
          ],
        },
        {
          t: 'A B2B services company',
          situation: 'Fewer top-of-funnel visits, but the buyers who remain are searching the company name and the problem.',
          plan: [
            'Measure demo requests and pipeline, not sessions.',
            'Strengthen branded demand through case studies, LinkedIn and credible third-party mentions.',
            'Keep the pages for commercial queries sharp: clear offer, proof and one next step.',
          ],
        },
        {
          t: 'A local business in Tirana — a shop, a clinic, a restaurant',
          situation: 'People increasingly get hours, prices and directions from a summary without ever opening your site.',
          plan: [
            'Make the facts identical everywhere: Google Business Profile, website, social profiles — name, address, hours, prices.',
            'Collect and answer reviews, in Albanian and in English where tourists search.',
            'Count calls, direction requests and orders as the success metric, not visits.',
          ],
        },
      ],
      bottom: 'A click is only a proxy for what you actually want. We rebuild reporting around revenue, qualified leads and calls first, and then decide how much any search channel deserves.',
    },
    sq: {
      slug: 'ai-pergjigjet-i-pari-sa-vlen-nje-klikim',
      tag: 'Kërkim & përmbajtje',
      title: 'Kur AI përgjigjet i pari, sa vlen një klikim?',
      summary: 'Studimet pajtohen se klikimet bien kur shfaqet një përmbledhje nga AI, por nuk pajtohen se sa. Rëndësi ka cilat nga kërkimet tuaja janë të ekspozuara dhe çfarë matni në vend të tyre.',
      confidence: {
        level: 'mixed',
        note: 'Shifrat vijnë nga studime të ndryshme me metoda të ndryshme, ndaj i paraqesim si interval dhe jo si vendim. Asnjëra nuk është matje e faqes suaj.',
      },
      changed: [
        'Rënia e raportuar e klikimeve ndryshon shumë: rreth një e treta për faqet në krye në një studim, deri rreth 70% aty ku shfaqen AI Overviews në një tjetër, dhe deri në 89% për disa botues.',
        'Humbjet përqendrohen te kërkimet informuese, jo-të-markës. Kërkimet me emrin e markës qëndrojnë më mirë.',
        'Trafiku i dukshëm dhe të ardhurat nuk lëvizin gjithmonë së bashku: disa analistë argumentojnë se klikimet e humbura shpesh janë me qëllim të ulët, ndaj të ardhurat mund të qëndrojnë ndërkohë që vizitat bien.',
        'Përmbledhjet javore të industrisë raportojnë edhe një përditësim kryesor (core update) të Google që po shpërndahet që nga 10 nëntori. Kontrolloni Search Status Dashboard të Google para se të nxirrni përfundime për çdo rënie.',
      ],
      scenariosIntro: 'I njëjti ndryshim godet një markë përmbajtjeje, një kompani B2B dhe një biznes lagjeje në mënyra krejt të ndryshme.',
      scenarios: [
        {
          t: 'Një markë që e ndërton vetëdijen përmes blogut',
          situation: 'Artikujt informues janë faqet më të ekspozuara, dhe nuk ishin kurrë ato që sillnin drejtpërdrejt të ardhurat.',
          plan: [
            'E ndajmë raportimin në kërkime informuese, të markës dhe komerciale, që një numër i vetëm i përbashkët të mos e fshehë pamjen.',
            'E zhvendosim përpjekjen te përmbajtja që një përmbledhje nuk mund ta zëvendësojë: të dhëna origjinale, krahasime të ndershme, mjete dhe përvojë e vërtetë.',
            'Ndërtojmë kanale që i zotëroni — email dhe komunitet — që arritja të mos varet nga marrja me qira e vëmendjes.',
          ],
        },
        {
          t: 'Një kompani shërbimesh B2B',
          situation: 'Më pak vizita në krye të hinkës, por blerësit që mbeten po kërkojnë emrin e kompanisë dhe problemin.',
          plan: [
            'Masim kërkesat për demo dhe pipeline, jo vizitat.',
            'Forcojmë kërkesën për markën përmes rasteve të studiuara, LinkedIn dhe përmendjeve të besueshme nga palë të treta.',
            'I mbajmë të mprehta faqet për kërkimet komerciale: ofertë e qartë, dëshmi dhe një hap i vetëm i radhës.',
          ],
        },
        {
          t: 'Një biznes lokal në Tiranë — dyqan, klinikë, restorant',
          situation: 'Njerëzit gjithnjë e më shumë marrin orarin, çmimet dhe udhëzimet nga një përmbledhje pa e hapur kurrë faqen tuaj.',
          plan: [
            'I bëjmë faktet identike kudo: Google Business Profile, faqja, profilet sociale — emri, adresa, orari, çmimet.',
            'Mbledhim dhe i përgjigjemi vlerësimeve, në shqip dhe në anglisht aty ku kërkojnë turistët.',
            'Si masë suksesi numërojmë telefonatat, kërkesat për udhëzime dhe porositë, jo vizitat.',
          ],
        },
      ],
      bottom: 'Një klikim është vetëm zëvendësues i asaj që ju vërtet dëshironi. Ne e ndërtojmë raportimin rreth të ardhurave, lead-eve të kualifikuara dhe telefonatave, dhe pastaj vendosim sa meriton secili kanal kërkimi.',
    },
  },

  {
    date: '2026-11-23',
    minutes: 5,
    sources: [
      { t: 'Heuking — Cookie consent under the Digital Omnibus: planned changes', u: 'https://www.heuking.de/en/news-events/newsletter-articles/detail/cookie-consent-under-the-digital-omnibus-planned-changes-and-technical-implementation.html' },
      { t: 'Taylor Wessing — The Digital Omnibus: cookies', u: 'https://www.taylorwessing.com/de/global-data-hub/2026/the-digital-omnibus-proposal/gdh---the-digital-omnibus---cookies' },
      { t: 'Osborne Clarke — Digital Omnibus reshapes EU cookie rules, leaves banner fatigue largely intact', u: 'https://osborneclarke.com/insights/digital-omnibus-reshapes-eu-cookie-rules-leaves-banner-fatigue-largely-intact' },
      { t: 'European Parliament — Legislative Train: Digital package', u: 'https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package' },
      { t: 'Albania — Law No. 124/2024 on the protection of personal data (Commissioner’s office)', u: 'https://idp.al/wp-content/uploads/2025/03/Law-no.124-2024.pdf' },
    ],
    en: {
      slug: 'eu-cookie-rules-may-change-not-yet',
      tag: 'Privacy & measurement',
      title: 'EU cookie rules may change — but not yet',
      summary: 'The EU’s Digital Omnibus proposal could reshape consent for cookies and tracking. It is still a proposal, so today’s rules apply. The smart move is to prepare for both outcomes.',
      confidence: {
        level: 'reported',
        note: 'This is a proposal in the legislative process, and sources disagree on its exact stage and on details such as browser signals. We link the sources and tell you to check the Parliament’s own tracker before acting on any date.',
      },
      changed: [
        'The Digital Omnibus is a European Commission proposal. One law firm reports that the Council adopted its position on 21 October 2026 and Parliament has not yet adopted its own; other sources describe an earlier stage. Check the Parliament’s legislative tracker for the live status.',
        'Per the summaries, consent would still be required for advertising, profiling and cross-site tracking, while some low-risk uses could become consent-free.',
        'Analysts expect a shift toward machine-readable preference signals. One report says the obligation to honour browser signals was dropped in June 2026; we could not confirm that against an official text.',
        'Law-firm assessments agree on the direction: the rules would change how consent is applied more than they would remove it.',
        'Separately, Albania’s Law No. 124/2024 on personal-data protection is aligned with the GDPR, which matters if your audience includes people in the EU.',
      ],
      scenariosIntro: 'The right preparation depends on who you sell to and which tools you rely on.',
      scenarios: [
        {
          t: 'A company that sells to customers in the EU',
          situation: 'Current GDPR and ePrivacy rules apply today, whatever happens in Brussels next year.',
          plan: [
            'Keep a compliant consent banner and check that the consent tool can read preference signals when they arrive.',
            'Build first-party data — email, CRM, owned audiences — so growth does not depend on every visitor accepting everything.',
            'Move key measurement server-side where it is lawful and clearly disclosed.',
          ],
        },
        {
          t: 'A business that sells only in the Albanian market',
          situation: 'Albanian law governs, and it follows the GDPR’s logic, but the day-to-day risk is mostly about how many tags you install.',
          plan: [
            'Start with privacy-friendly analytics and no advertising pixels by default.',
            'Add a consent step exactly when Meta, Google or TikTok tags go live, and update the privacy notice the same day.',
            'Write down what data is collected, why, and for how long.',
          ],
        },
        {
          t: 'An ad-heavy online shop on Meta, Google and TikTok',
          situation: 'If fewer visitors consent, platform-reported conversions shrink even when real sales do not.',
          plan: [
            'Improve event quality and use conversion APIs or enhanced conversions, within the consent that was given.',
            'Track blended revenue against total ad spend, so a reporting gap is not mistaken for a performance drop.',
            'Plan budgets on that blended number, and treat platform ROAS as one input.',
          ],
        },
      ],
      bottom: 'We do not wait for the law to settle. We build measurement that works with consent, and tell you plainly which parts of your numbers are modelled and which are counted.',
    },
    sq: {
      slug: 'rregullat-e-cookies-ne-be-mund-te-ndryshojne',
      tag: 'Privatësi & matje',
      title: 'Rregullat e cookies në BE mund të ndryshojnë — por jo ende',
      summary: 'Propozimi Digital Omnibus i BE-së mund ta ndryshojë pëlqimin për cookies dhe gjurmim. Është ende propozim, ndaj sot vlejnë rregullat aktuale. Zgjedhja e mençur është të përgatitemi për të dyja rezultatet.',
      confidence: {
        level: 'reported',
        note: 'Ky është propozim në procesin legjislativ, dhe burimet nuk pajtohen për fazën e saktë e as për detaje si sinjalet e shfletuesit. Ju japim burimet dhe ju kërkojmë të kontrolloni gjurmuesin e vetë Parlamentit para se të veproni mbi çdo datë.',
      },
      changed: [
        'Digital Omnibus është propozim i Komisionit Evropian. Një zyrë ligjore raporton se Këshilli miratoi pozicionin e vet më 21 tetor 2026 dhe Parlamenti ende jo; burime të tjera përshkruajnë fazë më të hershme. Kontrolloni gjurmuesin legjislativ të Parlamentit për statusin aktual.',
        'Sipas përmbledhjeve, pëlqimi do të kërkohet prapë për reklamim, profilizim dhe gjurmim ndër faqe, ndërsa disa përdorime me rrezik të ulët mund të bëhen pa pëlqim.',
        'Analistët pritin një zhvendosje drejt sinjaleve të preferencave të lexueshme nga makinat. Një raport thotë se detyrimi për respektimin e sinjaleve të shfletuesit u hoq në qershor 2026; nuk e konfirmuam dot këtë me një tekst zyrtar.',
        'Vlerësimet e zyrave ligjore pajtohen për drejtimin: rregullat do ta ndryshonin mënyrën si zbatohet pëlqimi më shumë sesa do ta shfuqizonin.',
        'Veçmas, Ligji nr. 124/2024 i Shqipërisë për mbrojtjen e të dhënave personale është i harmonizuar me GDPR, gjë që ka rëndësi nëse audienca juaj përfshin njerëz në BE.',
      ],
      scenariosIntro: 'Përgatitja e duhur varet nga kujt i shisni dhe cilave mjete u mbështeteni.',
      scenarios: [
        {
          t: 'Një kompani që u shet klientëve në BE',
          situation: 'Rregullat aktuale të GDPR dhe ePrivacy vlejnë sot, çfarëdo që ndodhë në Bruksel vitin tjetër.',
          plan: [
            'E mbajmë një banner pëlqimi në përputhje me ligjin dhe kontrollojmë që mjeti i pëlqimit mund t’i lexojë sinjalet e preferencave kur të vijnë.',
            'Ndërtojmë të dhëna origjinale — email, CRM, audienca të zotëruara — që rritja të mos varet nga çdo vizitor që pranon gjithçka.',
            'Matjet kryesore i zhvendosim në anën e serverit aty ku është e ligjshme dhe e njoftuar qartë.',
          ],
        },
        {
          t: 'Një biznes që shet vetëm në tregun shqiptar',
          situation: 'Ligji shqiptar është ai që vlen dhe ndjek logjikën e GDPR, por rreziku i përditshëm lidhet kryesisht me sa tag-e instaloni.',
          plan: [
            'Nisim me analitikë që respekton privatësinë dhe pa piksela reklamimi si parazgjedhje.',
            'Shtojmë hapin e pëlqimit pikërisht kur tag-et e Meta, Google ose TikTok futen në punë dhe e përditësojmë njoftimin e privatësisë po atë ditë.',
            'Shkruajmë çfarë të dhënash mblidhen, pse dhe për sa kohë.',
          ],
        },
        {
          t: 'Një dyqan online me shumë reklama në Meta, Google dhe TikTok',
          situation: 'Nëse më pak vizitorë japin pëlqim, konvertimet e raportuara nga platformat ulen edhe kur shitjet reale jo.',
          plan: [
            'Përmirësojmë cilësinë e ngjarjeve dhe përdorim conversion API ose enhanced conversions, brenda pëlqimit që është dhënë.',
            'Ndjekim të ardhurat e përbashkëta ndaj shpenzimit total të reklamave, që një boshllëk raportimi të mos ngatërrohet me rënie performance.',
            'Buxhetet i planifikojmë mbi atë numër të përbashkët dhe ROAS-in e platformës e trajtojmë si një të dhënë ndër të tjera.',
          ],
        },
      ],
      bottom: 'Ne nuk presim që ligji të qetësohet. Ndërtojmë matje që funksionon me pëlqim dhe ju themi hapur cilat pjesë të numrave tuaj janë të modeluara dhe cilat janë të numëruara.',
    },
  },
];
