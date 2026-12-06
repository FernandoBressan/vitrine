// Conteúdo da página "Como trabalho" (metodologia SIPBE + serviços), nos três idiomas.

export default {
  pt: {
    url: "/como-trabalho/",
    titulo: "Como trabalho",
    resumo: "A metodologia SIPBE e as formas de aplicá-la: diagnóstico, consultoria, gestão e indicadores, palestras.",
    indice: ["O princípio", "O problema", "Os três eixos", "O ciclo", "Formas de trabalhar"],

    abertura: {
      fotoAlt: "Fernando Bressan falando ao microfone em uma palestra",
      kicker: "AGRONEGÓCIO DE BAIXA EMISSÃO",
      titulo: "Metodologia SIPBE",
      texto: "Produzir mais, com menos risco e mais eficiência. Baixa emissão não é meta ambiental: é consequência de um sistema produtivo bem organizado.",
      citacao: "“Sustentabilidade sem eficiência é só intenção.”",
    },

    principio: {
      kicker: "O PRINCÍPIO",
      titulo: "Um sistema, não partes isoladas",
      texto: [
        "O SIPBE, Sistema Integrado de Pecuária de Baixa Emissão, é o método que desenvolvi para organizar a propriedade rural como um sistema único, em que gestão, produção e ambiente funcionam juntos.",
        "A lógica é simples: quando o sistema fica eficiente, a margem aumenta, o risco diminui e a baixa emissão aparece como consequência, não como meta isolada.",
      ],
      aplicaTitulo: "Onde se aplica",
      aplica: ["Pecuária", "Agricultura", "Propriedades rurais", "Empresas do agro", "Cooperativas", "Agroindústrias"],
      eixosTitulo: "Os três eixos",
      naoE: "O que o SIPBE não é",
      naoEItens: ["Um modelo ambiental isolado", "Um protocolo focado só em carbono", "Um selo de ESG para relatório"],
      naoEFecho: "Nenhuma pecuária é sustentável se não for eficiente, e nenhuma eficiência se sustenta sem os três eixos integrados.",
    },

    problema: {
      kicker: "O PROBLEMA",
      titulo: "O problema não é produzir. É sustentar.",
      texto: "Sustentar produtividade, margem e resiliência ao longo do tempo. Grande parte das operações rurais ainda trabalha de forma fragmentada:",
      fragmentos: ["gestão separada da produção", "produção separada do ambiente", "ESG tratado como obrigação", "sustentabilidade vista como custo"],
      exemplos: "Um foco no animal sem organizar o pasto. Um foco no solo sem conectar à produção. Um foco em carbono sem ligar ao resultado econômico.",
      resultadoTitulo: "O resultado é previsível",
      resultados: ["baixa eficiência", "aumento de risco", "perda de margem", "pressão ambiental", "dificuldade de sucessão", "dependência de corrigir problemas"],
      diagrama: {
        titulo: "O SIPBE troca partes isoladas por um sistema integrado",
        hoje: "Hoje: partes isoladas",
        com: "Com o SIPBE: sistema integrado",
        hojeEfeitos: ["baixa eficiência", "aumento de risco", "perda de margem"],
        comEfeitos: ["mais produtividade", "menos risco", "margem e resiliência"],
      },
    },

    eixos: {
      kicker: "OS TRÊS EIXOS",
      titulo: "Gestão, produção e ambiente funcionam como um só sistema",
      centro: "SIPBE",
      centroSub: "eficiência",
      verMais: "O que entra neste eixo",
      lista: [
        {
          id: "gestao",
          nome: "Gestão",
          sub: "Gestão Sustentável Eficiente (GSE)",
          circulo: "processos, indicadores",
          sintese: "Gestão aplicada ao chão da fazenda, não ESG de escritório.",
          texto: "É o eixo que estrutura todo o resto. Traz previsibilidade e controle, para que a eficiência deixe de depender do esforço individual.",
          itens: ["Diagnóstico de maturidade", "Processos e governança", "Liderança e cultura", "Indicadores", "Melhoria contínua"],
        },
        {
          id: "producao",
          nome: "Produção",
          sub: "Baixa emissão e agricultura regenerativa",
          circulo: "solo, pasto, animal",
          sintese: "Mitigar é produzir melhor, não produzir menos.",
          texto: "Trata a produção como engenharia biológica de eficiência: produzir melhor por área, por tempo e por animal.",
          itens: ["Solo vivo e funcional", "Pastagens produtivas", "Manejo conservacionista", "Bem-estar animal", "Menor tempo de permanência do animal", "Integração lavoura-pecuária-floresta (ILPF)", "Diversificação e intensificação sustentável"],
        },
        {
          id: "ambiente",
          nome: "Ambiente",
          sub: "ESG e valor da sustentabilidade",
          circulo: "ESG, risco, crédito",
          sintese: "ESG como estratégia de valor, não como marketing.",
          texto: "Transforma sustentabilidade em valor: menos risco, acesso a crédito, posicionamento de mercado, conformidade e novas oportunidades.",
          itens: ["Diagnóstico ESG", "Riscos ambientais e sociais", "Indicadores", "Adequação às normas", "Crédito de carbono", "Financiamentos verdes"],
        },
      ],
    },

    indicador: {
      kicker: "BAIXA EMISSÃO COMO INDICADOR",
      titulo: "Não é meta ideológica. É um indicador técnico de eficiência.",
      texto: "Quando o produtor mantém o solo estruturado, garante pastagens produtivas, reduz o tempo de permanência do animal e aumenta a produtividade por hectare, ele ao mesmo tempo:",
      ganhos: ["produz mais", "reduz riscos", "aumenta a margem", "ganha resiliência", "reduz a intensidade das emissões"],
    },

    ciclo: {
      kicker: "O CICLO DE TRABALHO",
      titulo: "Cada volta do ciclo leva o sistema a um patamar acima",
      novo: "novo ciclo, um patamar acima",
      etapas: [
        { nome: "Diagnosticar", curto: "ler o sistema", texto: "Entender o sistema como ele é, nos três eixos." },
        { nome: "Estruturar", curto: "ordenar a base", texto: "Organizar a base produtiva e definir a sequência certa de decisões." },
        { nome: "Implementar", curto: "executar junto", texto: "Executar com apoio técnico e acompanhamento." },
        { nome: "Medir", curto: "ler indicadores", texto: "Acompanhar indicadores que mostram se o sistema está respondendo." },
        { nome: "Evoluir", curto: "ajustar e subir", texto: "Ajustar e recomeçar o ciclo em um patamar acima." },
      ],
    },

    servicos: {
      kicker: "FORMAS DE TRABALHAR",
      titulo: "Como o SIPBE vira trabalho",
      texto: "Cada trabalho começa por entender o sistema como um todo. Escolha o ponto de partida que faz sentido para você.",
      promessa: "Não prometo “soluções ambientais”. Prometo resultados produtivos e econômicos primeiro, e sustentabilidade como consequência natural.",
      paraQuem: "Para quem",
      entrega: "O que entrega",
      conversar: "Conversar no WhatsApp",
      temas: "Temas",
      lista: [
        {
          id: "diagnostico",
          nome: "Diagnóstico SIPBE",
          selo: "Porta de entrada",
          paraQuem: "Para quem quer saber por onde começar antes de investir.",
          entrega: "Uma leitura técnica da propriedade nos três eixos, com os principais gargalos e a ordem certa para enfrentá-los.",
          mensagem: "Olá, Fernando. Tenho interesse no Diagnóstico SIPBE.",
        },
        {
          id: "consultoria",
          nome: "Consultoria SIPBE",
          paraQuem: "Para quem já sabe o que precisa mudar e quer apoio para executar.",
          entrega: "Reorganização da base produtiva, plano de ação e implementação, com monitoramento ao longo do ciclo. Resultado: sistema organizado, produtividade consistente e risco menor.",
          mensagem: "Olá, Fernando. Quero conversar sobre a Consultoria SIPBE.",
        },
        {
          id: "gestao",
          nome: "Gestão e indicadores",
          paraQuem: "Para operações que produzem bem, mas decidem sem números confiáveis.",
          entrega: "Processos, indicadores-chave e rotina de acompanhamento, para que as decisões se apoiem em dados. O ganho é previsibilidade, controle e rapidez.",
          mensagem: "Olá, Fernando. Quero estruturar gestão e indicadores na minha operação.",
        },
        {
          id: "palestras",
          nome: "Palestras",
          paraQuem: "Para eventos, empresas e instituições do agro, presencial ou online, adaptadas ao público.",
          entrega: "",
          temas: ["Baixa emissão como consequência da eficiência", "Gestão sustentável como fator de lucratividade", "Liderança humanizada no agro", "O agro que dá certo: sistema acima da parte"],
          mensagem: "Olá, Fernando. Gostaria de conversar sobre uma palestra.",
        },
      ],
    },

    entrega: {
      verMais: "Ver as seis dimensões, a missão, a visão e os valores",
      kicker: "O QUE O SISTEMA ENTREGA",
      titulo: "Seis dimensões de um sistema bem gerido",
      lista: [
        { nome: "Eficiência produtiva", texto: "Fazer mais com menos tempo, menos risco e menos perda." },
        { nome: "Sustentabilidade integrada", texto: "Produzir bem é a base da sustentabilidade." },
        { nome: "Governança transparente", texto: "Gestão clara, decisões sólidas e previsibilidade." },
        { nome: "Gestão humanizada", texto: "Resultados sustentáveis exigem pessoas engajadas." },
        { nome: "Responsabilidade social", texto: "Valor para pessoas, território e cadeia produtiva." },
        { nome: "Inovação e tecnologia", texto: "Tecnologia como meio, não como fim." },
      ],
    },

    proposito: {
      missaoTitulo: "Missão",
      missao: "Organizar sistemas produtivos do agronegócio para que eficiência, rentabilidade e sustentabilidade caminhem juntas, tornando a baixa emissão consequência natural de uma gestão bem estruturada.",
      visaoTitulo: "Visão",
      visao: "Ser referência na organização de sistemas produtivos de baixa emissão, mostrando que a forma mais sólida de reduzir riscos, emissões e desperdícios é aumentar a eficiência do sistema como um todo.",
      valoresTitulo: "Valores",
      valores: ["Eficiência antes de discurso", "Sistema acima da parte", "Gestão como eixo central", "A sequência correta importa", "Resultado econômico como condição da sustentabilidade", "Clareza, não complexidade", "Responsabilidade no longo prazo"],
    },

    leiaMais: { kicker: "LEIA MAIS", titulo: "Cartas sobre o método" },
    fecho: "Sustentabilidade não é discurso. É o reflexo de um sistema produtivo bem gerido.",
    linkHome: "Conheça o método →",
  },

  en: {
    url: "/en/how-i-work/",
    titulo: "How I work",
    resumo: "The SIPBE methodology and the ways to apply it: diagnosis, consulting, management and indicators, talks.",
    indice: ["The principle", "The problem", "The three pillars", "The cycle", "Ways to work together"],

    abertura: {
      fotoAlt: "Fernando Bressan speaking at a talk",
      kicker: "LOW-EMISSION AGRIBUSINESS",
      titulo: "The SIPBE methodology",
      texto: "Produce more, with less risk and more efficiency. Low emissions are not an environmental target: they are the consequence of a well-organised production system.",
      citacao: "“Sustainability without efficiency is only intention.”",
    },

    principio: {
      kicker: "THE PRINCIPLE",
      titulo: "One system, not isolated parts",
      texto: [
        "SIPBE, the Integrated Low-Emission Livestock System, is the method I developed to organise a farm as a single system in which management, production and environment work together.",
        "The logic is simple: when the system becomes efficient, margins grow, risk falls and low emissions appear as a consequence, not as an isolated target.",
      ],
      aplicaTitulo: "Where it applies",
      aplica: ["Livestock", "Crops", "Farms", "Agribusiness companies", "Cooperatives", "Agro-industries"],
      eixosTitulo: "The three pillars",
      naoE: "What SIPBE is not",
      naoEItens: ["An isolated environmental model", "A carbon-only protocol", "An ESG seal for reports"],
      naoEFecho: "No livestock operation is sustainable if it is not efficient, and no efficiency lasts without the three pillars working together.",
    },

    problema: {
      kicker: "THE PROBLEM",
      titulo: "The problem is not producing. It is sustaining.",
      texto: "Sustaining productivity, margin and resilience over time. Many rural operations still work in fragments:",
      fragmentos: ["management separate from production", "production separate from the environment", "ESG treated as an obligation", "sustainability seen as a cost"],
      exemplos: "A focus on the animal without organising the pasture. A focus on the soil without connecting it to production. A focus on carbon without linking it to economic results.",
      resultadoTitulo: "The outcome is predictable",
      resultados: ["low efficiency", "higher risk", "lost margin", "environmental pressure", "succession difficulties", "dependence on fixing problems"],
      diagrama: {
        titulo: "SIPBE replaces isolated parts with an integrated system",
        hoje: "Today: isolated parts",
        com: "With SIPBE: an integrated system",
        hojeEfeitos: ["low efficiency", "higher risk", "lost margin"],
        comEfeitos: ["more productivity", "less risk", "margin and resilience"],
      },
    },

    eixos: {
      kicker: "THE THREE PILLARS",
      titulo: "Management, production and environment work as one system",
      centro: "SIPBE",
      centroSub: "efficiency",
      verMais: "What this pillar covers",
      lista: [
        {
          id: "gestao",
          nome: "Management",
          sub: "Efficient Sustainable Management (GSE)",
          circulo: "processes, indicators",
          sintese: "Management on the farm floor, not ESG in the office.",
          texto: "The pillar that structures everything else. It brings predictability and control, so efficiency no longer depends on individual effort.",
          itens: ["Maturity diagnosis", "Processes and governance", "Leadership and culture", "Indicators", "Continuous improvement"],
        },
        {
          id: "producao",
          nome: "Production",
          sub: "Low emissions and regenerative agriculture",
          circulo: "soil, pasture, animal",
          sintese: "Mitigating means producing better, not producing less.",
          texto: "Treats production as biological efficiency engineering: producing better per area, per unit of time and per animal.",
          itens: ["Living, functional soil", "Productive pastures", "Conservation management", "Animal welfare", "Shorter time to slaughter", "Crop-livestock-forest integration (ICLF)", "Diversification and sustainable intensification"],
        },
        {
          id: "ambiente",
          nome: "Environment",
          sub: "ESG and the value of sustainability",
          circulo: "ESG, risk, credit",
          sintese: "ESG as a value strategy, not as marketing.",
          texto: "Turns sustainability into value: less risk, access to credit, market positioning, compliance and new opportunities.",
          itens: ["ESG diagnosis", "Environmental and social risks", "Indicators", "Regulatory compliance", "Carbon credits", "Green finance"],
        },
      ],
    },

    indicador: {
      kicker: "LOW EMISSIONS AS AN INDICATOR",
      titulo: "Not an ideological target. A technical indicator of efficiency.",
      texto: "When a producer keeps soil structured, ensures productive pastures, shortens the animal's time on the farm and raises productivity per hectare, they at the same time:",
      ganhos: ["produce more", "reduce risk", "increase margin", "gain resilience", "lower emission intensity"],
    },

    ciclo: {
      kicker: "THE WORK CYCLE",
      titulo: "Each turn of the cycle takes the system one level up",
      novo: "new cycle, one level up",
      etapas: [
        { nome: "Diagnose", curto: "read the system", texto: "Understand the system as it is, across the three pillars." },
        { nome: "Structure", curto: "order the base", texto: "Organise the productive base and set the right sequence of decisions." },
        { nome: "Implement", curto: "execute together", texto: "Execute with technical support and follow-up." },
        { nome: "Measure", curto: "read indicators", texto: "Track indicators that show whether the system is responding." },
        { nome: "Evolve", curto: "adjust and rise", texto: "Adjust and restart the cycle one level up." },
      ],
    },

    servicos: {
      kicker: "WAYS TO WORK TOGETHER",
      titulo: "How SIPBE becomes work",
      texto: "Every engagement starts by understanding the system as a whole. Choose the starting point that makes sense for you.",
      promessa: "I don't promise “environmental solutions”. I promise productive and economic results first, and sustainability as their natural consequence.",
      paraQuem: "For whom",
      entrega: "What you get",
      conversar: "Chat on WhatsApp",
      temas: "Topics",
      lista: [
        {
          id: "diagnostico",
          nome: "SIPBE Diagnosis",
          selo: "Starting point",
          paraQuem: "For those who want to know where to start before investing.",
          entrega: "A technical reading of the farm across the three pillars, with the main bottlenecks and the right order to tackle them.",
          mensagem: "Hello, Fernando. I'm interested in the SIPBE Diagnosis.",
        },
        {
          id: "consultoria",
          nome: "SIPBE Consulting",
          paraQuem: "For those who already know what needs to change and want support to execute.",
          entrega: "Reorganising the productive base, an action plan and implementation, with monitoring throughout the cycle. Result: an organised system, consistent productivity and lower risk.",
          mensagem: "Hello, Fernando. I'd like to talk about SIPBE Consulting.",
        },
        {
          id: "gestao",
          nome: "Management and indicators",
          paraQuem: "For operations that produce well but decide without reliable numbers.",
          entrega: "Processes, key indicators and a follow-up routine, so decisions rest on data. The gain is predictability, control and speed.",
          mensagem: "Hello, Fernando. I'd like to structure management and indicators in my operation.",
        },
        {
          id: "palestras",
          nome: "Talks",
          paraQuem: "For agribusiness events, companies and institutions, in person or online, tailored to the audience.",
          entrega: "",
          temas: ["Low emissions as a consequence of efficiency", "Sustainable management as a driver of profitability", "Human-centred leadership in agriculture", "Agriculture that works: the system above the part"],
          mensagem: "Hello, Fernando. I'd like to talk about a talk.",
        },
      ],
    },

    entrega: {
      verMais: "See the six dimensions, mission, vision and values",
      kicker: "WHAT THE SYSTEM DELIVERS",
      titulo: "Six dimensions of a well-managed system",
      lista: [
        { nome: "Productive efficiency", texto: "Doing more with less time, less risk and less loss." },
        { nome: "Integrated sustainability", texto: "Producing well is the basis of sustainability." },
        { nome: "Transparent governance", texto: "Clear management, solid decisions and predictability." },
        { nome: "Human-centred management", texto: "Sustainable results require engaged people." },
        { nome: "Social responsibility", texto: "Value for people, territory and the value chain." },
        { nome: "Innovation and technology", texto: "Technology as a means, not an end." },
      ],
    },

    proposito: {
      missaoTitulo: "Mission",
      missao: "To organise agribusiness production systems so that efficiency, profitability and sustainability go together, making low emissions the natural consequence of well-structured management.",
      visaoTitulo: "Vision",
      visao: "To be a reference in organising low-emission production systems, showing that the most solid way to reduce risk, emissions and waste is to raise the efficiency of the system as a whole.",
      valoresTitulo: "Values",
      valores: ["Efficiency before rhetoric", "The system above the part", "Management at the centre", "The right sequence matters", "Economic results as a condition for sustainability", "Clarity, not complexity", "Long-term responsibility"],
    },

    leiaMais: { kicker: "READ MORE", titulo: "Letters about the method" },
    fecho: "Sustainability is not rhetoric. It is the reflection of a well-managed production system.",
    linkHome: "Discover the method →",
  },

  es: {
    url: "/es/como-trabajo/",
    titulo: "Cómo trabajo",
    resumo: "La metodología SIPBE y las formas de aplicarla: diagnóstico, consultoría, gestión e indicadores, conferencias.",
    indice: ["El principio", "El problema", "Los tres ejes", "El ciclo", "Formas de trabajar"],

    abertura: {
      fotoAlt: "Fernando Bressan hablando en una conferencia",
      kicker: "AGRONEGOCIO DE BAJA EMISIÓN",
      titulo: "Metodología SIPBE",
      texto: "Producir más, con menos riesgo y más eficiencia. La baja emisión no es una meta ambiental: es la consecuencia de un sistema productivo bien organizado.",
      citacao: "“Sostenibilidad sin eficiencia es solo intención.”",
    },

    principio: {
      kicker: "EL PRINCIPIO",
      titulo: "Un sistema, no partes aisladas",
      texto: [
        "El SIPBE, Sistema Integrado de Ganadería de Baja Emisión, es el método que desarrollé para organizar la finca como un sistema único, en el que gestión, producción y ambiente funcionan juntos.",
        "La lógica es simple: cuando el sistema se vuelve eficiente, el margen aumenta, el riesgo disminuye y la baja emisión aparece como consecuencia, no como meta aislada.",
      ],
      aplicaTitulo: "Dónde se aplica",
      aplica: ["Ganadería", "Agricultura", "Fincas", "Empresas del agro", "Cooperativas", "Agroindustrias"],
      eixosTitulo: "Los tres ejes",
      naoE: "Lo que el SIPBE no es",
      naoEItens: ["Un modelo ambiental aislado", "Un protocolo centrado solo en carbono", "Un sello ESG para informes"],
      naoEFecho: "Ninguna ganadería es sostenible si no es eficiente, y ninguna eficiencia se sostiene sin los tres ejes integrados.",
    },

    problema: {
      kicker: "EL PROBLEMA",
      titulo: "El problema no es producir. Es sostener.",
      texto: "Sostener productividad, margen y resiliencia en el tiempo. Gran parte de las operaciones rurales todavía trabaja de forma fragmentada:",
      fragmentos: ["gestión separada de la producción", "producción separada del ambiente", "ESG tratado como obligación", "sostenibilidad vista como costo"],
      exemplos: "Un foco en el animal sin organizar el pasto. Un foco en el suelo sin conectarlo a la producción. Un foco en el carbono sin vincularlo al resultado económico.",
      resultadoTitulo: "El resultado es previsible",
      resultados: ["baja eficiencia", "más riesgo", "pérdida de margen", "presión ambiental", "dificultad de sucesión", "dependencia de corregir problemas"],
      diagrama: {
        titulo: "El SIPBE cambia partes aisladas por un sistema integrado",
        hoje: "Hoy: partes aisladas",
        com: "Con el SIPBE: sistema integrado",
        hojeEfeitos: ["baja eficiencia", "más riesgo", "pérdida de margen"],
        comEfeitos: ["más productividad", "menos riesgo", "margen y resiliencia"],
      },
    },

    eixos: {
      kicker: "LOS TRES EJES",
      titulo: "Gestión, producción y ambiente funcionan como un solo sistema",
      centro: "SIPBE",
      centroSub: "eficiencia",
      verMais: "Qué incluye este eje",
      lista: [
        {
          id: "gestao",
          nome: "Gestión",
          sub: "Gestión Sostenible Eficiente (GSE)",
          circulo: "procesos, indicadores",
          sintese: "Gestión aplicada al terreno de la finca, no ESG de oficina.",
          texto: "Es el eje que estructura todo lo demás. Aporta previsibilidad y control, para que la eficiencia deje de depender del esfuerzo individual.",
          itens: ["Diagnóstico de madurez", "Procesos y gobernanza", "Liderazgo y cultura", "Indicadores", "Mejora continua"],
        },
        {
          id: "producao",
          nome: "Producción",
          sub: "Baja emisión y agricultura regenerativa",
          circulo: "suelo, pasto, animal",
          sintese: "Mitigar es producir mejor, no producir menos.",
          texto: "Trata la producción como ingeniería biológica de eficiencia: producir mejor por área, por tiempo y por animal.",
          itens: ["Suelo vivo y funcional", "Pasturas productivas", "Manejo conservacionista", "Bienestar animal", "Menor tiempo de permanencia del animal", "Integración agrícola-ganadera-forestal (IAGF)", "Diversificación e intensificación sostenible"],
        },
        {
          id: "ambiente",
          nome: "Ambiente",
          sub: "ESG y valor de la sostenibilidad",
          circulo: "ESG, riesgo, crédito",
          sintese: "ESG como estrategia de valor, no como marketing.",
          texto: "Transforma la sostenibilidad en valor: menos riesgo, acceso a crédito, posicionamiento de mercado, cumplimiento y nuevas oportunidades.",
          itens: ["Diagnóstico ESG", "Riesgos ambientales y sociales", "Indicadores", "Adecuación a las normas", "Créditos de carbono", "Financiamiento verde"],
        },
      ],
    },

    indicador: {
      kicker: "LA BAJA EMISIÓN COMO INDICADOR",
      titulo: "No es una meta ideológica. Es un indicador técnico de eficiencia.",
      texto: "Cuando el productor mantiene el suelo estructurado, asegura pasturas productivas, reduce el tiempo de permanencia del animal y aumenta la productividad por hectárea, al mismo tiempo:",
      ganhos: ["produce más", "reduce riesgos", "aumenta el margen", "gana resiliencia", "reduce la intensidad de las emisiones"],
    },

    ciclo: {
      kicker: "EL CICLO DE TRABAJO",
      titulo: "Cada vuelta del ciclo lleva el sistema a un nivel superior",
      novo: "nuevo ciclo, un nivel más arriba",
      etapas: [
        { nome: "Diagnosticar", curto: "leer el sistema", texto: "Entender el sistema tal como es, en los tres ejes." },
        { nome: "Estructurar", curto: "ordenar la base", texto: "Organizar la base productiva y definir la secuencia correcta de decisiones." },
        { nome: "Implementar", curto: "ejecutar juntos", texto: "Ejecutar con apoyo técnico y seguimiento." },
        { nome: "Medir", curto: "leer indicadores", texto: "Seguir indicadores que muestran si el sistema está respondiendo." },
        { nome: "Evolucionar", curto: "ajustar y subir", texto: "Ajustar y reiniciar el ciclo en un nivel superior." },
      ],
    },

    servicos: {
      kicker: "FORMAS DE TRABAJAR",
      titulo: "Cómo el SIPBE se convierte en trabajo",
      texto: "Cada trabajo empieza por entender el sistema como un todo. Elija el punto de partida que tenga sentido para usted.",
      promessa: "No prometo “soluciones ambientales”. Prometo resultados productivos y económicos primero, y la sostenibilidad como consecuencia natural.",
      paraQuem: "Para quién",
      entrega: "Qué entrega",
      conversar: "Conversar por WhatsApp",
      temas: "Temas",
      lista: [
        {
          id: "diagnostico",
          nome: "Diagnóstico SIPBE",
          selo: "Punto de partida",
          paraQuem: "Para quien quiere saber por dónde empezar antes de invertir.",
          entrega: "Una lectura técnica de la finca en los tres ejes, con los principales cuellos de botella y el orden correcto para enfrentarlos.",
          mensagem: "Hola, Fernando. Me interesa el Diagnóstico SIPBE.",
        },
        {
          id: "consultoria",
          nome: "Consultoría SIPBE",
          paraQuem: "Para quien ya sabe qué necesita cambiar y quiere apoyo para ejecutar.",
          entrega: "Reorganización de la base productiva, plan de acción e implementación, con seguimiento a lo largo del ciclo. Resultado: sistema organizado, productividad constante y menor riesgo.",
          mensagem: "Hola, Fernando. Quiero conversar sobre la Consultoría SIPBE.",
        },
        {
          id: "gestao",
          nome: "Gestión e indicadores",
          paraQuem: "Para operaciones que producen bien, pero deciden sin números confiables.",
          entrega: "Procesos, indicadores clave y rutina de seguimiento, para que las decisiones se apoyen en datos. La ganancia es previsibilidad, control y rapidez.",
          mensagem: "Hola, Fernando. Quiero estructurar gestión e indicadores en mi operación.",
        },
        {
          id: "palestras",
          nome: "Conferencias",
          paraQuem: "Para eventos, empresas e instituciones del agro, presenciales u online, adaptadas al público.",
          entrega: "",
          temas: ["La baja emisión como consecuencia de la eficiencia", "La gestión sostenible como factor de rentabilidad", "Liderazgo humanizado en el agro", "El agro que funciona: el sistema por encima de la parte"],
          mensagem: "Hola, Fernando. Me gustaría conversar sobre una conferencia.",
        },
      ],
    },

    entrega: {
      verMais: "Ver las seis dimensiones, la misión, la visión y los valores",
      kicker: "LO QUE EL SISTEMA ENTREGA",
      titulo: "Seis dimensiones de un sistema bien gestionado",
      lista: [
        { nome: "Eficiencia productiva", texto: "Hacer más con menos tiempo, menos riesgo y menos pérdida." },
        { nome: "Sostenibilidad integrada", texto: "Producir bien es la base de la sostenibilidad." },
        { nome: "Gobernanza transparente", texto: "Gestión clara, decisiones sólidas y previsibilidad." },
        { nome: "Gestión humanizada", texto: "Los resultados sostenibles exigen personas comprometidas." },
        { nome: "Responsabilidad social", texto: "Valor para las personas, el territorio y la cadena productiva." },
        { nome: "Innovación y tecnología", texto: "La tecnología como medio, no como fin." },
      ],
    },

    proposito: {
      missaoTitulo: "Misión",
      missao: "Organizar sistemas productivos del agronegocio para que eficiencia, rentabilidad y sostenibilidad avancen juntas, haciendo de la baja emisión la consecuencia natural de una gestión bien estructurada.",
      visaoTitulo: "Visión",
      visao: "Ser referencia en la organización de sistemas productivos de baja emisión, mostrando que la forma más sólida de reducir riesgos, emisiones y desperdicios es aumentar la eficiencia del sistema en su conjunto.",
      valoresTitulo: "Valores",
      valores: ["Eficiencia antes que discurso", "El sistema por encima de la parte", "La gestión como eje central", "La secuencia correcta importa", "El resultado económico como condición de la sostenibilidad", "Claridad, no complejidad", "Responsabilidad a largo plazo"],
    },

    leiaMais: { kicker: "LEA MÁS", titulo: "Cartas sobre el método" },
    fecho: "La sostenibilidad no es discurso. Es el reflejo de un sistema productivo bien gestionado.",
    linkHome: "Conozca el método →",
  },
};
