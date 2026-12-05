// Dados gerais do site, iguais nos três idiomas.
// Troque os valores entre [colchetes] pelos reais.

export default {
  nome: "Fernando Bressan",
  url: "https://fernandobressan.com.br",
  cidade: "Campo Grande (MS)",

  contato: {
    email: "[seu@email.com.br]",
    telefone: "[+55 67 0000-0000]",
    // Número no formato internacional, só dígitos (ex.: 5567999999999)
    whatsapp: "[5567000000000]",
  },

  // Redes sociais: deixe "url" vazio para esconder uma rede
  redes: [
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/[seu-perfil]" },
    { nome: "Instagram", url: "https://www.instagram.com/[seu-perfil]" },
    { nome: "YouTube", url: "" },
    { nome: "Lattes", url: "" },
  ],

  // Carta de Domingo no LinkedIn (link da newsletter)
  cartaLinkedin: "https://www.linkedin.com/newsletters/[id-da-carta]",

  // MailerLite: cole aqui o endereço "action" do formulário incorporado
  mailerlite: {
    action: "",
  },

  // Números da seção "Quem escreve"
  numeros: {
    anos: "[00]",
    assinantes: "[000]",
    cartas: "[00]",
    palestras: "[00]",
  },

  // Os seis temas (a chave é usada no campo "tema" de cada carta)
  temas: ["gestao", "pecuaria", "esg", "solo", "lideranca", "mercado"],
};
