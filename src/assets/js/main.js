// Pequenas interações do site. Tudo funciona sem JavaScript; aqui só melhora.

document.documentElement.classList.remove("no-js");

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
    if (form.dataset.mailerlite !== "sim") {
      aviso.textContent = form.dataset.breve;
      return;
    }
    try {
      await fetch(form.action, { method: "POST", body: new FormData(form), mode: "no-cors" });
      aviso.textContent = form.dataset.ok;
      form.reset();
    } catch (err) {
      form.submit();
    }
  });
});
