// Mini Diagnóstico GSE: perguntas, níveis e planos (PT).
// Para mudar um texto, edite aqui. A página e o cálculo leem este arquivo.
export default {
  escala: ["Sempre", "Frequentemente", "Às vezes", "Raramente", "Nunca"], // vale 4, 3, 2, 1, 0
  pilares: [
    {
      id: "gov",
      nome: "Governança ética",
      apoio: "Propósito, cultura e coerência",
      forte: "Sua liderança decide com propósito e coerência. Isso dá base para tudo o que vem depois.",
      comecar: [
        "Escreva em uma frase o propósito do negócio além do lucro e use essa frase como critério nas três próximas decisões importantes.",
        "Escolha uma decisão recente e confira se ela seguiu o que o negócio diz valorizar. Onde não seguiu, defina o que muda.",
        "Crie uma pauta fixa e mensal com a liderança, ou com a família na fazenda, sobre coerência entre discurso e prática.",
      ],
      avancar: [
        "Formalize as regras de decisão: alçadas, conflitos de interesse e quem responde por quê.",
        "Inclua critérios ambientais e sociais na escolha de fornecedores e parceiros.",
        "Prepare a sucessão e a continuidade da gestão, para que os valores não dependam de uma só pessoa.",
      ],
    },
    {
      id: "efi",
      nome: "Eficiência produtiva",
      apoio: "Processos, dados e indicadores",
      forte: "Você já usa dados para produzir melhor. É o pilar que mais rápido vira dinheiro.",
      comecar: [
        "Escolha três indicadores de desperdício (água, energia, insumos ou tempo) e acompanhe todo mês.",
        "Ligue cada indicador a um objetivo do negócio. Se não serve a nenhum, troque por outro que sirva.",
        "Separe parte do ganho de eficiência para financiar as próximas ações de sustentabilidade.",
      ],
      avancar: [
        "Calcule o custo por unidade produzida (arroba, saca, litro ou peça) e acompanhe a tendência.",
        "Meça as emissões dos processos principais e veja onde eficiência e menos emissão andam juntas.",
        "Transforme os ganhos em metas anuais, com revisão a cada trimestre.",
      ],
    },
    {
      id: "imp",
      nome: "Impacto positivo",
      apoio: "Metas, reputação e diferencial",
      forte: "Seu impacto é real e comprovável. Isso abre portas para mercado, crédito e reputação.",
      comecar: [
        "Defina uma meta ambiental e uma social, com número, prazo e um responsável com nome.",
        "Antes de comunicar qualquer ação, junte a evidência: dado, foto ou documento. Reputação vem da prova.",
        "Mostre à equipe como a sustentabilidade vira vantagem: custo menor, acesso a mercado, crédito.",
      ],
      avancar: [
        "Organize as evidências num relatório simples, anual, que você possa mostrar a compradores e bancos.",
        "Avalie uma certificação, protocolo ou programa de bonificação que valorize o que você já faz.",
        "Use o seu caso para gerar reputação: conte resultados com números, não só intenções.",
      ],
    },
  ],
  perguntas: [
    { p: "gov", t: "A liderança atua com um propósito claro, além do lucro?" },
    { p: "gov", t: "A cultura da empresa ou da fazenda influencia as decisões do dia a dia?" },
    { p: "gov", t: "Existe coerência entre o discurso e a prática nas decisões estratégicas?" },
    { p: "efi", t: "Os processos são ajustados com base em dados reais?" },
    { p: "efi", t: "O que se investe em sustentabilidade se paga com o próprio resultado do negócio?" },
    { p: "efi", t: "Os indicadores de produtividade estão ligados à estratégia do negócio?" },
    { p: "imp", t: "Existem metas ambientais e sociais claras, com responsáveis definidos?" },
    { p: "imp", t: "A reputação sustentável do negócio vem de prática real, e não só de marketing?" },
    { p: "imp", t: "A equipe enxerga a sustentabilidade como vantagem competitiva?" },
  ],
  niveis: [
    { min: 0, nome: "Nível 1: Sustentabilidade de discurso", texto: "O tema aparece mais nas falas do que nas decisões. O primeiro ganho vem de dar propósito e prova ao que já se faz." },
    { min: 40, nome: "Nível 2: Sustentabilidade em construção", texto: "Há boas iniciativas, mas ainda soltas. Falta ligar governança, eficiência e impacto num mesmo jeito de gerir." },
    { min: 60, nome: "Nível 3: Sustentabilidade de gestão", texto: "A sustentabilidade já orienta parte das decisões. O próximo passo é medir melhor e transformar a prática em diferencial." },
    { min: 80, nome: "Nível 4: Sustentabilidade estratégica", texto: "A sustentabilidade sustenta resultado. Vale reunir as evidências para mercado, crédito e certificações." },
  ],
  whatsappTexto: "Olá, Fernando! Fiz o Mini Diagnóstico GSE no seu site e gostaria de conversar sobre o meu resultado.",
};
