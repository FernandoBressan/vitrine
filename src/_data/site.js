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
  cartaLinkedin: "https://www.linkedin.com/newsletters/a-carta-de-domingo-7294334299615432704",

  // MailerLite: cole aqui o endereço "action" do formulário incorporado
  mailerlite: {
    action: "",
  },

  // Números da seção "Quem escreve"
  numeros: {
    // deixe "" para esconder um número
    anos: "20",
    assinantes: "",
    cartas: "",
    palestras: "",
  },

  // Os seis temas (a chave é usada no campo "tema" de cada carta)
  temas: ["gestao", "pecuaria", "esg", "solo", "lideranca", "mercado"],
};
