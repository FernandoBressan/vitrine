// Dados gerais do site, iguais nos três idiomas.
// Troque os valores entre [colchetes] pelos reais.

export default {
  nome: "Fernando Bressan",
  url: "https://fernandobressan.com.br",
  cidade: "Campo Grande (MS)",

  contato: {
    email: "", // deixe "" para esconder o e-mail
    telefone: "+55 67 99678-3224",
    // Número no formato internacional, só dígitos (ex.: 5567999999999)
    whatsapp: "5567996783224",
  },

  // Redes sociais: deixe "url" vazio para esconder uma rede
  redes: [
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/fernandobressan/" },
    { nome: "Instagram", url: "https://www.instagram.com/fernandobressan/" },
    { nome: "YouTube", url: "https://www.youtube.com/@fernando.bressan" },
    { nome: "Lattes", url: "" },
  ],

  // Carta de Domingo no LinkedIn (link da newsletter)
  cartaLinkedin: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7294334299615432704",

  // Brevo: endereço "action" do formulário de inscrição (Brevo > Formulários > código para incorporar)
  // Não é segredo: é o mesmo endereço que aparece no código público do formulário.
  brevo: {
    action: "https://53d98084.sibforms.com/serve/MUIFAEcR6pzMDZ1GRkFlIvpfa0zEbkZEp0NorGLJXHlDk1GhsibyeqosmJK_AEqZS9yTXvwSST92Zeyzc1Ar7nDtwWhfp_TUayO8JPDSkCg2VWhmF6tWluzDW8saHSwUUkX-OZ5hqT2MryvKl2ichkrCbLSnanbjJc2U1OU93bz6MCTWM7IDb-E2DnubGmFsF29qFnYDFhhGGn-jww==",
  },

  // Cartas mostradas em "Cartas sobre o método" (página Como trabalho), pela chave
  cartasMetodo: [
    "sustentabilidade-e-consequencia-como-organizar-o-sistema-da-fazenda",
    "a-pecuaria-como-sistema-de-engenharia-e-nao-como",
    "carbono-nao-e-estrategia-e-consequencia",
  ],

  // Números da seção "Quem escreve"
  numeros: {
    // deixe "" para esconder um número
    anos: "20",
    assinantes: "",
    cartas: "auto", // "auto" conta as cartas publicadas
    palestras: "",
  },

  // Os seis temas (a chave é usada no campo "tema" de cada carta)
  temas: ["gestao", "pecuaria", "esg", "solo", "lideranca", "mercado"],
};
