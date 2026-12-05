// Pequenas interações do site. Tudo funciona sem JavaScript; aqui só melhora.

document.documentElement.classList.remove("no-js");

// Animações leves ao aparecer na tela
const anima = document.querySelectorAll("[data-anima]");
if (anima.length && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-anima");
  const obs = new IntersectionObserver((itens) => {
    itens.forEach((i) => {
      if (i.isIntersecting) {
        i.target.classList.add("visivel");
        obs.unobserve(i.target);
      }
    });
  }, { threshold: 0.3 });
  anima.forEach((el) => obs.observe(el));
}

// Menu no celular
const menuBotao = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");
if (menuBotao && menu) {
  menuBotao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBotao.setAttribute("aria-expanded", String(aberto));
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("aberto");
      menuBotao.setAttribute("aria-expanded", "false");
    })
  );
}

// E-mail e WhatsApp ficam invertidos no HTML (contra robôs) e são montados aqui
const inverte = (v) => (v || "").split("").reverse().join("");
let emailReal = "";
document.querySelectorAll("[data-email-u]").forEach((a) => {
  emailReal = inverte(a.dataset.emailU) + "@" + inverte(a.dataset.emailD);
  a.href = "mailto:" + emailReal;
  a.textContent = emailReal;
});
document.querySelectorAll("[data-wa]").forEach((a) => {
  const texto = a.dataset.waTexto ? "?text=" + encodeURIComponent(a.dataset.waTexto) : "";
  a.href = "https://wa.me/" + inverte(a.dataset.wa) + texto;
});
document.querySelectorAll("[data-copiar-email]").forEach((b) => (b.dataset.copiar = emailReal));

// Botões "copiar" (e-mail, link da carta)
document.querySelectorAll("[data-copiar]").forEach((botao) => {
  const original = botao.textContent;
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(botao.dataset.copiar);
    } catch (e) {
      /* sem acesso à área de transferência */
    }
    botao.textContent = botao.dataset.copiado;
    setTimeout(() => (botao.textContent = original), 2500);
  });
});

// Mapa de perguntas
document.querySelectorAll("[data-mapa]").forEach((mapa) => {
  const botoes = mapa.querySelectorAll("[data-tema]");
  const paineis = mapa.querySelectorAll("[data-painel]");
  botoes.forEach((b) =>
    b.addEventListener("click", () => {
      botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      paineis.forEach((p) => (p.hidden = p.dataset.painel !== b.dataset.tema));
    })
  );
});

// Acervo: filtro por tema e busca
document.querySelectorAll("[data-acervo]").forEach((acervo) => {
  const itens = [...acervo.querySelectorAll("li[data-tema]")];
  const filtros = acervo.querySelectorAll("[data-filtro]");
  const busca = acervo.querySelector("[data-busca]");
  const conta = acervo.querySelector("[data-conta]");
  const vazio = acervo.querySelector("[data-vazio]");
  let tema = new URLSearchParams(location.search).get("tema") || "";

  const aplicar = () => {
    const q = (busca.value || "").toLowerCase().trim();
    let n = 0;
    itens.forEach((li) => {
      const ok = (!tema || li.dataset.tema === tema) && (!q || li.dataset.texto.includes(q));
      li.hidden = !ok;
      if (ok) n++;
    });
    filtros.forEach((f) => f.setAttribute("aria-pressed", String(f.dataset.filtro === tema)));
    conta.textContent = `${n} ${n === 1 ? acervo.dataset.uma : acervo.dataset.varias}`;
    vazio.hidden = n !== 0;
  };

  filtros.forEach((f) =>
    f.addEventListener("click", () => {
      tema = f.dataset.filtro;
      aplicar();
    })
  );
  busca.addEventListener("input", aplicar);
  aplicar();
});

// Formulário de assinatura (MailerLite)
document.querySelectorAll(".assinar__form").forEach((form) => {
  const aviso = form.parentElement.querySelector(".assinar__aviso");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mel = form.querySelector("[data-mel]");
    if (mel && mel.value) return; // campo invisível preenchido: é robô
    if (form.dataset.mailerlite !== "sim") {
      aviso.textContent = form.dataset.breve;
      return;
    }
    try {
      const dados = new FormData(form);
      dados.delete("site_url");
      await fetch(form.action, { method: "POST", body: dados, mode: "no-cors" });
      aviso.textContent = form.dataset.ok;
      form.reset();
    } catch (err) {
      form.submit();
    }
  });
});
