// Textos do site nos três idiomas.
// Para mudar uma frase, procure-a aqui no idioma certo.

export default {
  pt: {
    locale: "pt-BR",
    paisagem: { legenda: "Gestão, produção e ambiente na mesma paisagem.", alt: "Paisagem rural ao amanhecer com gado no pasto, mata nativa, rio e lavoura em curvas de nível." },
    privacidadeUrl: "/privacidade/",
    privacidade: { titulo: "Política de privacidade" },
    nomeCarta: "Carta de Domingo",
    inicio: "/",
    acervoUrl: "/cartas/",
    tituloInicio: "Fernando Bressan · Gestão e sustentabilidade no agronegócio",
    descricao:
      "Fernando Bressan, engenheiro agrônomo e zootecnista em Campo Grande (MS). Gestão de fazendas, eficiência, pecuária de baixa emissão e sustentabilidade no agronegócio, na Carta de Domingo.",
    menu: { cartas: "Cartas", temas: "Temas", tese: "Tese", sobre: "Sobre", trabalho: "Como trabalho", contato: "Contato" },
    pularConteudo: "Pular para o conteúdo",
    abrirMenu: "Abrir menu",
    profissao: "Engenheiro agrônomo e zootecnista",

    hero: {
      kicker: "ENGENHEIRO AGRÔNOMO E ZOOTECNISTA · CAMPO GRANDE (MS)",
      titulo: "E se a baixa emissão fosse apenas a consequência de uma fazenda bem gerida?",
      texto:
        "Escrevo toda semana sobre gestão, eficiência e sustentabilidade no agronegócio. Aqui estão as Cartas de Domingo, as ideias por trás delas e o trabalho que nasce delas.",
      ler: "Ler a carta mais recente",
      assinar: "Assinar a Carta de Domingo",
    },

    semana: {
      kicker: "A CARTA MAIS RECENTE",
      anteriores: "CARTAS ANTERIORES",
      lerCompleta: "Ler a carta completa →",
      verTodas: "Ver todas as cartas →",
      min: "min de leitura",
      fotoPlaceholder: "[foto de campo da carta]",
    },

    mapa: {
      kicker: "MAPA DE PERGUNTAS",
      titulo: "Seis assuntos, uma mesma pergunta",
      texto: "Cada carta parte de uma dúvida real do campo. Escolha um tema e veja a pergunta que ele investiga.",
      todasDoTema: "Todas as cartas deste tema →",
      nenhuma: "As primeiras cartas deste tema estão a caminho.",
      grupo: "Temas",
    },

    temas: {
      gestao: { nome: "Gestão e eficiência", pergunta: "Como organizar processos e decisões para que a fazenda funcione como um sistema?" },
      pecuaria: { nome: "Pecuária de baixa emissão", pergunta: "Por que produzir mais por hectare é a forma mais sólida de emitir menos?" },
      esg: { nome: "ESG na prática", pergunta: "Quando o ESG deixa de ser obrigação e vira resultado do sistema?" },
      solo: { nome: "Solo, pasto e integração", pergunta: "O que muda quando solo vivo e integração viram estratégia de negócio?" },
      lideranca: { nome: "Liderança e pessoas", pergunta: "Que tipo de liderança sustenta resultado no longo prazo?" },
      mercado: { nome: "Mercado e cadeia da carne", pergunta: "Como o que acontece na fazenda chega ao balcão e ao prato?" },
    },

    tese: {
      kicker: "MINHA TESE",
      frase: "Sustentabilidade sem eficiência é só",
      fraseDestaque: "intenção.",
      eixos: [
        { nome: "Gestão", desc: "Processos, indicadores e decisão" },
        { nome: "Produção", desc: "Solo, pasto, integração e ciclo curto" },
        { nome: "Ambiente", desc: "Conformidade, risco e reputação" },
      ],
      resultado: { nome: "Baixa emissão", desc: "Não é o ponto de partida. É a consequência." },
      sipbe: "Conheça o SIPBE, a metodologia por trás da tese →",
    },

    sobre: {
      kicker: "QUEM ESCREVE",
      titulo: "Do campo à gestão, da gestão ao texto",
      bio: "Sou Fernando Bressan, engenheiro agrônomo e zootecnista em Campo Grande (MS). Trabalho na ligação entre a produção rural, o mercado, as políticas públicas e a inovação.",
      fotoPlaceholder: "[sua foto, em campo]",
      fotoAlt: "Fernando Bressan em uma pastagem ao entardecer",
      numeros: { anos: "anos de profissão", assinantes: "assinantes da Carta", cartas: "cartas publicadas", palestras: "palestras" },
      trajetoria: "Minha trajetória",
      conheca: "Conheça o Fernando",
      redes: "Redes sociais",
      marcos: [
        { titulo: "Atuação institucional", itens: [
          { ano: "2026", texto: "Coordenador adjunto da comissão eleitoral das eleições do Sistema Confea/Crea em Mato Grosso do Sul" },
          { ano: "Desde 2025", texto: "Conselheiro do CREA-MS (mandato 2025–2027), na Câmara Especializada de Agronomia e, desde março de 2025, membro e relator da Comissão de Ética Profissional" },
          { ano: "2025", texto: "Coordenador da comissão organizadora do 11º Congresso Estadual de Profissionais do CREA-MS" },
          { ano: "2024–2026", texto: "Tesoureiro da AEAMS, Associação dos Engenheiros Agrônomos de Mato Grosso do Sul" },
        ] },
        { titulo: "Carreira e projetos", itens: [
          { ano: "Desde 2025", texto: "Autor da Carta de Domingo, newsletter semanal sobre gestão e sustentabilidade no agro" },
          { ano: "2025", texto: "Criador da metodologia SIPBE e autor do ebook sobre gestão estrutural de fazendas" },
          { ano: "Desde 2023", texto: "Consultor em gestão sustentável e, desde 2024, em gestão estratégica no agronegócio pela Co_labore Educação Empresarial" },
          { ano: "2022–2023", texto: "Consultor técnico estadual do Sistema Famasul, com inteligência de mercado" },
          { ano: "2017–2022", texto: "Gestão comercial de sementes: gerente de sementes na TOTALPEC (Bolívia), supervisor de vendas na Germipasto e supervisor regional na Sementes Bonamigo" },
          { ano: "2007–2014", texto: "Início na venda técnica, na Alimenta Nutrição Animal e na Cooperativa Agrícola Mista de Adamantina" },
        ] },
        { titulo: "Formação", itens: [
          { ano: "Desde 2025", texto: "Mestrado em Zootecnia na UEMS, com pesquisa sobre a estimativa das emissões de gases de efeito estufa na bovinocultura de corte de Mato Grosso do Sul" },
          { ano: "2022", texto: "MBA em Gestão Comercial, Anhanguera Uniderp" },
          { ano: "2017", texto: "Agronomia, UNOESTE" },
          { ano: "2007", texto: "Zootecnia, UNOESTE" },
        ] },
      ],
      conhecaTexto: [
        "Sou engenheiro agrônomo e zootecnista, com 20 anos de experiência conectando sustentabilidade, gestão e eficiência no agronegócio. Trabalho com propriedades, empresas, cooperativas e agroindústrias, na pecuária e na agricultura, ajudando o setor a evoluir com clareza, método e resultados mensuráveis.",
        "Me formei em Zootecnia e em Agronomia pela UNOESTE, fiz MBA em Gestão Comercial e, desde 2025, curso o mestrado em Zootecnia na UEMS, onde estudo as emissões de gases de efeito estufa da pecuária de corte de Mato Grosso do Sul. Antes da consultoria, passei mais de uma década na área comercial do agro, liderando equipes e abrindo mercados, sempre interagindo e lidando com pessoas.",
        "Não acredito em discursos prontos nem em soluções de prateleira. Acredito que a forma mais sólida de reduzir riscos e aumentar a produtividade é organizar o sistema produtivo para funcionar como um todo. Daí nasceram a metodologia SIPBE, o ebook sobre gestão estrutural de fazendas e, toda semana, a Carta de Domingo.",
        "Minha ligação com o campo vem de família. Meu bisavô veio da Itália para trabalhar no café no Brasil, meu avô foi gerente de fazenda e meu pai seguiu o mesmo caminho. Morei em fazenda até os 16 anos e nunca perdi esse contato. As duas formações que escolhi, Agronomia e Zootecnia, são a minha forma de devolver ao campo o que ele me proporcionou.",
      ],
    },

    trabalho: {
      kicker: "COMO TRABALHO",
      intro: "Quando uma ideia da Carta precisa virar prática, trabalho assim.",
      itens: [
        { nome: "Diagnóstico SIPBE", desc: "Um retrato honesto do sistema produtivo, com as prioridades na ordem certa." },
        { nome: "Consultoria SIPBE", desc: "Acompanhamento para estruturar, implementar, medir e evoluir." },
        { nome: "Gestão e indicadores", desc: "Processos, números e painéis para decidir com clareza." },
        { nome: "Palestras", desc: "Gestão sustentável, liderança e eficiência para eventos e equipes." },
      ],
    },

    assinar: {
      titulo: "Receba a Carta de Domingo",
      texto: "Uma reflexão por semana sobre gestão e sustentabilidade no agro.",
      label: "Seu e-mail",
      placeholder: "seu@email.com",
      botao: "Assinar por e-mail",
      linkedin: "ou assine no LinkedIn →",
      ok: "Pronto! Confira seu e-mail para confirmar a assinatura.",
      breve: "A assinatura por e-mail abre em breve. Enquanto isso, acompanhe pelo LinkedIn.",
      consentimento: 'Ao assinar, você concorda com a nossa <a href="/privacidade/">política de privacidade</a>. Dá para sair a qualquer momento.',
    },

    contato: {
      kicker: "CONTATO",
      titulo: "Vamos conversar?",
      texto: "Se uma carta tocou num problema da sua fazenda, empresa ou instituição, me escreva. Respondo pessoalmente.",
      whatsapp: "Conversar no WhatsApp",
      arroba: "arroba",
      copiar: "Copiar e-mail",
      copiado: "E-mail copiado",
      telefone: "TELEFONE",
      onde: "ONDE ESTOU",
      redes: "REDES",
    },

    series: { pecuaria: { kicker: "PECUÁRIA SUSTENTÁVEL", nome: "Pecuária Sustentável" } },
    carta: {
      kicker: "CARTA DE DOMINGO",
      voltar: "← Todas as cartas",
      compartilhar: "Compartilhar",
      copiarLink: "Copiar link",
      linkCopiado: "Link copiado",
      gostou: "Gostou desta carta?",
      proxima: "Receba a próxima no domingo.",
      assinar: "Assinar a Carta de Domingo",
      relacionadas: "CARTAS RELACIONADAS",
      ate: "Até domingo que vem,",
      pontes: {
        gestao: "É sobre isso que trato no <a href=\"/como-trabalho/#servicos\">Diagnóstico SIPBE</a>: um retrato honesto do sistema produtivo, com as prioridades na ordem certa.",
        pecuaria: "É sobre isso que trato na <a href=\"/como-trabalho/#servicos\">Consultoria SIPBE</a>: produzir mais por hectare, com menos risco.",
        esg: "É sobre isso que trato no <a href=\"/como-trabalho/#servicos\">Diagnóstico SIPBE</a>: transformar ESG em resultado do sistema.",
        solo: "É sobre isso que trato na <a href=\"/como-trabalho/#servicos\">Consultoria SIPBE</a>: solo, pasto e integração como estratégia.",
        lideranca: "É sobre isso que falo nas <a href=\"/como-trabalho/#servicos\">palestras</a>: liderança que sustenta resultado.",
        mercado: "É sobre isso que trato em <a href=\"/como-trabalho/#servicos\">gestão e indicadores</a>: decidir com números claros.",
      },
    },

    acervo: {
      kicker: "ACERVO",
      titulo: "Cartas de Domingo",
      texto: "Todas as cartas, da mais recente à primeira. Filtre por tema ou procure por uma palavra.",
      buscar: "Procurar nas cartas",
      buscarPlaceholder: "Ex.: sucessão, pastagem, ESG",
      todos: "Todos",
      filtrar: "Filtrar por tema",
      uma: "carta",
      varias: "cartas",
      nenhuma: "Nenhuma carta encontrada com esse filtro.",
    },

    rodape: "Engenheiro agrônomo e zootecnista",
  },

  en: {
    locale: "en-US",
    paisagem: { legenda: "Management, production and environment in the same landscape.", alt: "Rural landscape at dawn with cattle on pasture, native forest, a river and contour-planted crops." },
    privacidadeUrl: "/en/privacy/",
    privacidade: { titulo: "Privacy policy" },
    nomeCarta: "Sunday Letter",
    inicio: "/en/",
    acervoUrl: "/en/letters/",
    tituloInicio: "Fernando Bressan · Management and sustainability in agribusiness",
    descricao:
      "Fernando Bressan, agronomist and animal scientist in Campo Grande, Brazil. Farm management, efficiency, low-emission livestock and sustainability in agribusiness, in the Sunday Letter.",
    menu: { cartas: "Letters", temas: "Topics", tese: "Thesis", sobre: "About", trabalho: "How I work", contato: "Contact" },
    pularConteudo: "Skip to content",
    abrirMenu: "Open menu",
    profissao: "Agronomist and animal scientist",

    hero: {
      kicker: "AGRONOMIST AND ANIMAL SCIENTIST · CAMPO GRANDE, BRAZIL",
      titulo: "What if low emissions were simply the result of a well-managed farm?",
      texto:
        "Every week I write about management, efficiency and sustainability in agribusiness. Here you will find the Sunday Letters, the ideas behind them and the work that grows out of them.",
      ler: "Read the latest letter",
      assinar: "Subscribe to the Sunday Letter",
    },

    semana: {
      kicker: "THE LATEST LETTER",
      anteriores: "PREVIOUS LETTERS",
      lerCompleta: "Read the full letter →",
      verTodas: "See all letters →",
      min: "min read",
      fotoPlaceholder: "[field photo for the letter]",
    },

    mapa: {
      kicker: "MAP OF QUESTIONS",
      titulo: "Six topics, one question",
      texto: "Every letter starts from a real question from the field. Pick a topic to see the question it explores.",
      todasDoTema: "All letters on this topic →",
      nenhuma: "The first letters on this topic are on their way.",
      grupo: "Topics",
    },

    temas: {
      gestao: { nome: "Management and efficiency", pergunta: "How do you organise processes and decisions so the farm works as a system?" },
      pecuaria: { nome: "Low-emission livestock", pergunta: "Why is producing more per hectare the most solid way to emit less?" },
      esg: { nome: "ESG in practice", pergunta: "When does ESG stop being an obligation and become a result of the system?" },
      solo: { nome: "Soil, pasture and integration", pergunta: "What changes when living soil and integration become business strategy?" },
      lideranca: { nome: "Leadership and people", pergunta: "What kind of leadership sustains results in the long run?" },
      mercado: { nome: "Market and the beef chain", pergunta: "How does what happens on the farm reach the counter and the plate?" },
    },

    tese: {
      kicker: "MY THESIS",
      frase: "Sustainability without efficiency is only",
      fraseDestaque: "intention.",
      eixos: [
        { nome: "Management", desc: "Processes, indicators and decisions" },
        { nome: "Production", desc: "Soil, pasture, integration and short cycles" },
        { nome: "Environment", desc: "Compliance, risk and reputation" },
      ],
      resultado: { nome: "Low emissions", desc: "Not the starting point. The consequence." },
      sipbe: "Meet SIPBE, the methodology behind the thesis →",
    },

    sobre: {
      kicker: "THE WRITER",
      titulo: "From the field to management, from management to writing",
      bio: "I'm Fernando Bressan, an agronomist and animal scientist based in Campo Grande, Brazil. My work connects rural production with markets, public policy and innovation.",
      fotoPlaceholder: "[your photo, in the field]",
      fotoAlt: "Fernando Bressan in a pasture at sunset",
      numeros: { anos: "years in the profession", assinantes: "letter subscribers", cartas: "letters published", palestras: "talks" },
      trajetoria: "My career",
      conheca: "Get to know Fernando",
      redes: "Social media",
      marcos: [
        { titulo: "Institutional roles", itens: [
          { ano: "2026", texto: "Deputy coordinator of the electoral committee for the Confea/Crea system elections in Mato Grosso do Sul" },
          { ano: "Since 2025", texto: "Board member of CREA-MS (Regional Council of Engineering and Agronomy, term 2025–2027), on the Specialised Chamber of Agronomy and, since March 2025, member and rapporteur of the Professional Ethics Committee" },
          { ano: "2025", texto: "Chair of the organising committee of the 11th State Congress of Professionals of CREA-MS" },
          { ano: "2024–2026", texto: "Treasurer of AEAMS, the Association of Agronomic Engineers of Mato Grosso do Sul" },
        ] },
        { titulo: "Career and projects", itens: [
          { ano: "Since 2025", texto: "Author of the Sunday Letter, a weekly newsletter on management and sustainability in agriculture" },
          { ano: "2025", texto: "Creator of the SIPBE methodology and author of an ebook on farm structural management" },
          { ano: "Since 2023", texto: "Consultant in sustainable management and, since 2024, in strategic agribusiness management with Co_labore Educação Empresarial" },
          { ano: "2022–2023", texto: "State technical consultant at Sistema Famasul, working with market intelligence" },
          { ano: "2017–2022", texto: "Commercial management in seeds: seed manager at TOTALPEC (Bolivia), sales supervisor at Germipasto and regional supervisor at Sementes Bonamigo" },
          { ano: "2007–2014", texto: "Started in technical sales, at Alimenta Nutrição Animal and Cooperativa Agrícola Mista de Adamantina" },
        ] },
        { titulo: "Education", itens: [
          { ano: "Since 2025", texto: "Master's in Animal Science at UEMS, researching how to estimate greenhouse gas emissions from beef cattle farming in Mato Grosso do Sul" },
          { ano: "2022", texto: "MBA in Sales Management, Anhanguera Uniderp" },
          { ano: "2017", texto: "Agronomy, UNOESTE" },
          { ano: "2007", texto: "Animal Science, UNOESTE" },
        ] },
      ],
      conhecaTexto: [
        "I am an agronomist and animal scientist with 20 years of experience connecting sustainability, management and efficiency in agribusiness. I work with farms, companies, cooperatives and agro-industries, in livestock and crops, helping the sector evolve with clarity, method and measurable results.",
        "I graduated in Animal Science and Agronomy from UNOESTE, earned an MBA in Sales Management and, since 2025, have been pursuing a master's in Animal Science at UEMS, where I study greenhouse gas emissions from beef cattle in Mato Grosso do Sul. Before consulting, I spent more than a decade in agribusiness sales, leading teams and opening markets, always working with and dealing with people.",
        "I don't believe in ready-made speeches or off-the-shelf solutions. I believe the most solid way to reduce risk and raise productivity is to organise the production system to work as a whole. That is where the SIPBE methodology, the ebook on farm structural management and, every week, the Sunday Letter came from.",
        "My connection to the land runs in the family. My great-grandfather came from Italy to work on coffee farms in Brazil, my grandfather was a farm manager and my father followed the same path. I lived on a farm until I was 16 and never lost that bond. The two degrees I chose, Agronomy and Animal Science, are my way of giving back to the countryside what it gave me.",
      ],
    },

    trabalho: {
      kicker: "HOW I WORK",
      intro: "When an idea from the Letter needs to become practice, this is how I work.",
      itens: [
        { nome: "SIPBE Diagnosis", desc: "An honest picture of the production system, with priorities in the right order." },
        { nome: "SIPBE Consulting", desc: "Support to structure, implement, measure and improve." },
        { nome: "Management and indicators", desc: "Processes, numbers and dashboards for clear decisions." },
        { nome: "Talks", desc: "Sustainable management, leadership and efficiency for events and teams." },
      ],
    },

    assinar: {
      titulo: "Get the Sunday Letter",
      texto: "One reflection a week on management and sustainability in agriculture.",
      label: "Your email",
      placeholder: "you@email.com",
      botao: "Subscribe by email",
      linkedin: "or subscribe on LinkedIn →",
      ok: "Done! Check your inbox to confirm your subscription.",
      breve: "Email subscription opens soon. Meanwhile, follow on LinkedIn.",
      consentimento: 'By subscribing you agree to our <a href="/en/privacy/">privacy policy</a>. You can unsubscribe at any time.',
    },

    contato: {
      kicker: "CONTACT",
      titulo: "Shall we talk?",
      texto: "If a letter touched on a problem in your farm, company or institution, write to me. I reply personally.",
      whatsapp: "Chat on WhatsApp",
      arroba: "at",
      copiar: "Copy email",
      copiado: "Email copied",
      telefone: "PHONE",
      onde: "WHERE I AM",
      redes: "SOCIAL",
    },

    series: { pecuaria: { kicker: "SUSTAINABLE LIVESTOCK", nome: "Sustainable Livestock" } },
    carta: {
      kicker: "SUNDAY LETTER",
      voltar: "← All letters",
      compartilhar: "Share",
      copiarLink: "Copy link",
      linkCopiado: "Link copied",
      gostou: "Enjoyed this letter?",
      proxima: "Get the next one on Sunday.",
      assinar: "Subscribe to the Sunday Letter",
      relacionadas: "RELATED LETTERS",
      ate: "Until next Sunday,",
      pontes: {
        gestao: "This is what I work on in the <a href=\"/en/how-i-work/#servicos\">SIPBE Diagnosis</a>: an honest picture of the production system, with priorities in the right order.",
        pecuaria: "This is what I work on in <a href=\"/en/how-i-work/#servicos\">SIPBE Consulting</a>: producing more per hectare, with less risk.",
        esg: "This is what I work on in the <a href=\"/en/how-i-work/#servicos\">SIPBE Diagnosis</a>: turning ESG into a result of the system.",
        solo: "This is what I work on in <a href=\"/en/how-i-work/#servicos\">SIPBE Consulting</a>: soil, pasture and integration as strategy.",
        lideranca: "This is what I speak about in my <a href=\"/en/how-i-work/#servicos\">talks</a>: leadership that sustains results.",
        mercado: "This is what I work on in <a href=\"/en/how-i-work/#servicos\">management and indicators</a>: deciding with clear numbers.",
      },
    },

    acervo: {
      kicker: "ARCHIVE",
      titulo: "Sunday Letters",
      texto: "Every letter, from the latest to the first. Filter by topic or search for a word.",
      buscar: "Search the letters",
      buscarPlaceholder: "E.g. succession, pasture, ESG",
      todos: "All",
      filtrar: "Filter by topic",
      uma: "letter",
      varias: "letters",
      nenhuma: "No letters match this filter.",
    },

    rodape: "Agronomist and animal scientist",
  },

  es: {
    locale: "es-ES",
    paisagem: { legenda: "Gestión, producción y ambiente en el mismo paisaje.", alt: "Paisaje rural al amanecer con ganado en la pastura, bosque nativo, un río y cultivos en curvas de nivel." },
    privacidadeUrl: "/es/privacidad/",
    privacidade: { titulo: "Política de privacidad" },
    nomeCarta: "Carta del Domingo",
    inicio: "/es/",
    acervoUrl: "/es/cartas/",
    tituloInicio: "Fernando Bressan · Gestión y sostenibilidad en el agronegocio",
    descricao:
      "Fernando Bressan, ingeniero agrónomo y zootecnista en Campo Grande (Brasil). Gestión de fincas, eficiencia, ganadería de bajas emisiones y sostenibilidad en el agronegocio, en la Carta del Domingo.",
    menu: { cartas: "Cartas", temas: "Temas", tese: "Tesis", sobre: "Sobre mí", trabalho: "Cómo trabajo", contato: "Contacto" },
    pularConteudo: "Saltar al contenido",
    abrirMenu: "Abrir menú",
    profissao: "Ingeniero agrónomo y zootecnista",

    hero: {
      kicker: "INGENIERO AGRÓNOMO Y ZOOTECNISTA · CAMPO GRANDE, BRASIL",
      titulo: "¿Y si la baja emisión fuera solo la consecuencia de una finca bien gestionada?",
      texto:
        "Cada semana escribo sobre gestión, eficiencia y sostenibilidad en el agronegocio. Aquí están las Cartas del Domingo, las ideas detrás de ellas y el trabajo que nace de ellas.",
      ler: "Leer la carta más reciente",
      assinar: "Suscribirse a la Carta del Domingo",
    },

    semana: {
      kicker: "LA CARTA MÁS RECIENTE",
      anteriores: "CARTAS ANTERIORES",
      lerCompleta: "Leer la carta completa →",
      verTodas: "Ver todas las cartas →",
      min: "min de lectura",
      fotoPlaceholder: "[foto de campo de la carta]",
    },

    mapa: {
      kicker: "MAPA DE PREGUNTAS",
      titulo: "Seis temas, una misma pregunta",
      texto: "Cada carta parte de una duda real del campo. Elija un tema y vea la pregunta que investiga.",
      todasDoTema: "Todas las cartas de este tema →",
      nenhuma: "Las primeras cartas de este tema están en camino.",
      grupo: "Temas",
    },

    temas: {
      gestao: { nome: "Gestión y eficiencia", pergunta: "¿Cómo organizar procesos y decisiones para que la finca funcione como un sistema?" },
      pecuaria: { nome: "Ganadería de baja emisión", pergunta: "¿Por qué producir más por hectárea es la forma más sólida de emitir menos?" },
      esg: { nome: "ESG en la práctica", pergunta: "¿Cuándo el ESG deja de ser obligación y se convierte en resultado del sistema?" },
      solo: { nome: "Suelo, pasto e integración", pergunta: "¿Qué cambia cuando el suelo vivo y la integración se vuelven estrategia de negocio?" },
      lideranca: { nome: "Liderazgo y personas", pergunta: "¿Qué tipo de liderazgo sostiene resultados a largo plazo?" },
      mercado: { nome: "Mercado y cadena de la carne", pergunta: "¿Cómo llega lo que pasa en la finca al mostrador y al plato?" },
    },

    tese: {
      kicker: "MI TESIS",
      frase: "Sostenibilidad sin eficiencia es solo",
      fraseDestaque: "intención.",
      eixos: [
        { nome: "Gestión", desc: "Procesos, indicadores y decisiones" },
        { nome: "Producción", desc: "Suelo, pasto, integración y ciclo corto" },
        { nome: "Ambiente", desc: "Cumplimiento, riesgo y reputación" },
      ],
      resultado: { nome: "Baja emisión", desc: "No es el punto de partida. Es la consecuencia." },
      sipbe: "Conozca el SIPBE, la metodología detrás de la tesis →",
    },

    sobre: {
      kicker: "QUIÉN ESCRIBE",
      titulo: "Del campo a la gestión, de la gestión al texto",
      bio: "Soy Fernando Bressan, ingeniero agrónomo y zootecnista en Campo Grande, Brasil. Trabajo en la conexión entre la producción rural, el mercado, las políticas públicas y la innovación.",
      fotoPlaceholder: "[su foto, en el campo]",
      fotoAlt: "Fernando Bressan en una pastura al atardecer",
      numeros: { anos: "años de profesión", assinantes: "suscriptores de la Carta", cartas: "cartas publicadas", palestras: "conferencias" },
      trajetoria: "Mi trayectoria",
      conheca: "Conozca a Fernando",
      redes: "Redes sociales",
      marcos: [
        { titulo: "Actuación institucional", itens: [
          { ano: "2026", texto: "Coordinador adjunto de la comisión electoral de las elecciones del Sistema Confea/Crea en Mato Grosso do Sul" },
          { ano: "Desde 2025", texto: "Consejero del CREA-MS (Consejo Regional de Ingeniería y Agronomía, mandato 2025–2027), en la Cámara Especializada de Agronomía y, desde marzo de 2025, miembro y relator de la Comisión de Ética Profesional" },
          { ano: "2025", texto: "Coordinador de la comisión organizadora del 11.º Congreso Estatal de Profesionales del CREA-MS" },
          { ano: "2024–2026", texto: "Tesorero de la AEAMS, Asociación de Ingenieros Agrónomos de Mato Grosso do Sul" },
        ] },
        { titulo: "Carrera y proyectos", itens: [
          { ano: "Desde 2025", texto: "Autor de la Carta del Domingo, boletín semanal sobre gestión y sostenibilidad en el agro" },
          { ano: "2025", texto: "Creador de la metodología SIPBE y autor del ebook sobre gestión estructural de fincas" },
          { ano: "Desde 2023", texto: "Consultor en gestión sostenible y, desde 2024, en gestión estratégica del agronegocio en Co_labore Educação Empresarial" },
          { ano: "2022–2023", texto: "Consultor técnico estatal del Sistema Famasul, con inteligencia de mercado" },
          { ano: "2017–2022", texto: "Gestión comercial de semillas: gerente de semillas en TOTALPEC (Bolivia), supervisor de ventas en Germipasto y supervisor regional en Sementes Bonamigo" },
          { ano: "2007–2014", texto: "Inicio en la venta técnica, en Alimenta Nutrição Animal y en la Cooperativa Agrícola Mista de Adamantina" },
        ] },
        { titulo: "Formación", itens: [
          { ano: "Desde 2025", texto: "Maestría en Zootecnia en la UEMS, con una investigación sobre la estimación de las emisiones de gases de efecto invernadero en la ganadería de carne de Mato Grosso do Sul" },
          { ano: "2022", texto: "MBA en Gestión Comercial, Anhanguera Uniderp" },
          { ano: "2017", texto: "Agronomía, UNOESTE" },
          { ano: "2007", texto: "Zootecnia, UNOESTE" },
        ] },
      ],
      conhecaTexto: [
        "Soy ingeniero agrónomo y zootecnista, con 20 años de experiencia conectando sostenibilidad, gestión y eficiencia en el agronegocio. Trabajo con fincas, empresas, cooperativas y agroindustrias, en ganadería y agricultura, ayudando al sector a evolucionar con claridad, método y resultados medibles.",
        "Me formé en Zootecnia y en Agronomía en la UNOESTE, hice un MBA en Gestión Comercial y, desde 2025, curso la maestría en Zootecnia en la UEMS, donde estudio las emisiones de gases de efecto invernadero de la ganadería de carne de Mato Grosso do Sul. Antes de la consultoría, pasé más de una década en el área comercial del agro, liderando equipos y abriendo mercados, siempre interactuando y tratando con personas.",
        "No creo en discursos prefabricados ni en soluciones de estantería. Creo que la forma más sólida de reducir riesgos y aumentar la productividad es organizar el sistema productivo para que funcione como un todo. De ahí nacieron la metodología SIPBE, el ebook sobre gestión estructural de fincas y, cada semana, la Carta del Domingo.",
        "Mi vínculo con el campo viene de familia. Mi bisabuelo llegó de Italia para trabajar en el café en Brasil, mi abuelo fue administrador de finca y mi padre siguió el mismo camino. Viví en una finca hasta los 16 años y nunca perdí ese contacto. Las dos carreras que elegí, Agronomía y Zootecnia, son mi forma de devolverle al campo lo que me dio.",
      ],
    },

    trabalho: {
      kicker: "CÓMO TRABAJO",
      intro: "Cuando una idea de la Carta necesita volverse práctica, trabajo así.",
      itens: [
        { nome: "Diagnóstico SIPBE", desc: "Un retrato honesto del sistema productivo, con las prioridades en el orden correcto." },
        { nome: "Consultoría SIPBE", desc: "Acompañamiento para estructurar, implementar, medir y evolucionar." },
        { nome: "Gestión e indicadores", desc: "Procesos, números y paneles para decidir con claridad." },
        { nome: "Conferencias", desc: "Gestión sostenible, liderazgo y eficiencia para eventos y equipos." },
      ],
    },

    assinar: {
      titulo: "Reciba la Carta del Domingo",
      texto: "Una reflexión por semana sobre gestión y sostenibilidad en el agro.",
      label: "Su correo",
      placeholder: "su@correo.com",
      botao: "Suscribirse por correo",
      linkedin: "o suscríbase en LinkedIn →",
      ok: "¡Listo! Revise su correo para confirmar la suscripción.",
      breve: "La suscripción por correo abre pronto. Mientras tanto, sígala en LinkedIn.",
      consentimento: 'Al suscribirse acepta nuestra <a href="/es/privacidad/">política de privacidad</a>. Puede darse de baja en cualquier momento.',
    },

    contato: {
      kicker: "CONTACTO",
      titulo: "¿Conversamos?",
      texto: "Si una carta tocó un problema de su finca, empresa o institución, escríbame. Respondo personalmente.",
      whatsapp: "Conversar por WhatsApp",
      arroba: "arroba",
      copiar: "Copiar correo",
      copiado: "Correo copiado",
      telefone: "TELÉFONO",
      onde: "DÓNDE ESTOY",
      redes: "REDES",
    },

    series: { pecuaria: { kicker: "GANADERÍA SOSTENIBLE", nome: "Ganadería Sostenible" } },
    carta: {
      kicker: "CARTA DEL DOMINGO",
      voltar: "← Todas las cartas",
      compartilhar: "Compartir",
      copiarLink: "Copiar enlace",
      linkCopiado: "Enlace copiado",
      gostou: "¿Le gustó esta carta?",
      proxima: "Reciba la próxima el domingo.",
      assinar: "Suscribirse a la Carta del Domingo",
      relacionadas: "CARTAS RELACIONADAS",
      ate: "Hasta el próximo domingo,",
      pontes: {
        gestao: "Es lo que trabajo en el <a href=\"/es/como-trabajo/#servicos\">Diagnóstico SIPBE</a>: un retrato honesto del sistema productivo, con las prioridades en el orden correcto.",
        pecuaria: "Es lo que trabajo en la <a href=\"/es/como-trabajo/#servicos\">Consultoría SIPBE</a>: producir más por hectárea, con menos riesgo.",
        esg: "Es lo que trabajo en el <a href=\"/es/como-trabajo/#servicos\">Diagnóstico SIPBE</a>: convertir el ESG en resultado del sistema.",
        solo: "Es lo que trabajo en la <a href=\"/es/como-trabajo/#servicos\">Consultoría SIPBE</a>: suelo, pasto e integración como estrategia.",
        lideranca: "Es de lo que hablo en mis <a href=\"/es/como-trabajo/#servicos\">conferencias</a>: liderazgo que sostiene resultados.",
        mercado: "Es lo que trabajo en <a href=\"/es/como-trabajo/#servicos\">gestión e indicadores</a>: decidir con números claros.",
      },
    },

    acervo: {
      kicker: "ARCHIVO",
      titulo: "Cartas del Domingo",
      texto: "Todas las cartas, de la más reciente a la primera. Filtre por tema o busque una palabra.",
      buscar: "Buscar en las cartas",
      buscarPlaceholder: "Ej.: sucesión, pastura, ESG",
      todos: "Todos",
      filtrar: "Filtrar por tema",
      uma: "carta",
      varias: "cartas",
      nenhuma: "Ninguna carta coincide con este filtro.",
    },

    rodape: "Ingeniero agrónomo y zootecnista",
  },
};
