// Mini Diagnóstico GSE: perguntas, cálculo e resultado, tudo no navegador.
// Os textos vêm de src/_data/diagnostico.js (gravados na página como JSON).
// Nada é enviado a lugar nenhum, a não ser o e-mail, se a pessoa assinar a Carta.

(() => {
  const raiz = document.querySelector("[data-diag]");
  const fonte = document.getElementById("diag-dados");
  if (!raiz || !fonte) return;

  const D = JSON.parse(fonte.textContent);
  const $ = (s) => raiz.querySelector(s);
  const telas = raiz.querySelectorAll("[data-tela]");
  const respostas = new Array(D.perguntas.length).fill(null);
  const pilar = (id) => D.pilares.find((p) => p.id === id);
  let i = 0;

  const mostra = (nome, foco) => {
    telas.forEach((t) => (t.hidden = t.dataset.tela !== nome));
    raiz.scrollIntoView({ block: "start" });
    if (foco) foco.focus({ preventScroll: true });
  };

  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };

  function pergunta() {
    const q = D.perguntas[i];
    const total = D.perguntas.length;
    $("[data-prog-txt]").textContent = `${i + 1} de ${total}`;
    $("[data-prog-bar]").style.width = `${(i / total) * 100}%`;
    $("[data-q-pilar]").textContent = pilar(q.p).nome;
    $("[data-q-texto]").textContent = q.t;
    const lista = $("[data-q-opcoes]");
    lista.replaceChildren(
      ...D.escala.map((txt, k) => {
        const li = el("li");
        const b = el("button", "diag__opcao");
        b.type = "button";
        b.dataset.k = k;
        b.setAttribute("aria-pressed", String(respostas[i] === k));
        b.append(el("span", "diag__letra", "ABCDE"[k]), el("span", null, txt));
        li.append(b);
        return li;
      })
    );
    const seguir = $("[data-seguir]");
    seguir.disabled = respostas[i] === null;
    seguir.textContent = i === total - 1 ? "Ver meu resultado" : "Próxima";
  }

  $("[data-q-opcoes]").addEventListener("click", (e) => {
    const b = e.target.closest(".diag__opcao");
    if (!b) return;
    respostas[i] = Number(b.dataset.k);
    pergunta();
    if (i < D.perguntas.length - 1) {
      setTimeout(() => {
        i++;
        pergunta();
        $("[data-q-texto]").focus({ preventScroll: true });
      }, 250);
    }
  });

  $("[data-comecar]").addEventListener("click", () => {
    i = 0;
    mostra("pergunta", $("[data-q-texto]"));
    pergunta();
  });
  $("[data-voltar]").addEventListener("click", () => {
    if (i === 0) return mostra("intro");
    i--;
    pergunta();
  });
  $("[data-seguir]").addEventListener("click", () => {
    if (respostas[i] === null) return;
    if (i < D.perguntas.length - 1) {
      i++;
      pergunta();
    } else resultado();
  });

  function resultado() {
    // Sempre = 4 ... Nunca = 0; cada pilar vai a 0–100; a nota geral é a média dos pilares.
    const notas = D.pilares.map((p) => {
      let soma = 0, max = 0;
      D.perguntas.forEach((q, k) => {
        if (q.p !== p.id) return;
        soma += 4 - respostas[k];
        max += 4;
      });
      return { ...p, v: Math.round((soma / max) * 100) };
    });
    const geral = Math.round(notas.reduce((a, n) => a + n.v, 0) / notas.length);
    const nivel = [...D.niveis].reverse().find((n) => geral >= n.min);
    const ordem = [...notas].sort((a, b) => a.v - b.v);
    const fraco = ordem[0];
    const forte = ordem[ordem.length - 1];

    $("[data-r-nota]").style.setProperty("--v", geral);
    $("[data-r-num]").textContent = geral;
    $("[data-r-nivel]").textContent = nivel.nome;
    $("[data-r-texto]").textContent = nivel.texto;

    $("[data-r-barras]").replaceChildren(
      ...notas.map((n) => {
        const linha = el("div", "diag__barra" + (n.v < 50 ? " diag__barra--atencao" : ""));
        const topo = el("div", "diag__barra-topo");
        topo.append(el("span", null, n.nome), el("b", null, `${n.v} / 100`));
        const trilho = el("div", "diag__barra-trilho");
        const fill = el("i");
        fill.style.width = `${n.v}%`;
        trilho.append(fill);
        linha.append(topo, trilho);
        return linha;
      })
    );

    const pf = $("[data-r-forte]");
    pf.hidden = forte.v === fraco.v;
    pf.replaceChildren(el("strong", null, `Seu ponto forte: ${forte.nome}. `), document.createTextNode(forte.forte));

    // Plano: 2 passos do pilar mais fraco + 1 do segundo mais fraco.
    // "Começar" para nota abaixo de 60, "Avançar" para 60 ou mais.
    const passos = (n) => (n.v < 60 ? n.comecar : n.avancar);
    const plano = [
      { n: fraco, t: passos(fraco)[0] },
      { n: fraco, t: passos(fraco)[1] },
      { n: ordem[1], t: passos(ordem[1])[0] },
    ];
    $("[data-r-plano]").replaceChildren(
      ...plano.map((p) => {
        const li = el("li");
        li.append(el("strong", null, p.n.nome), el("span", null, p.t));
        return li;
      })
    );

    $("[data-r-conversa]").hidden = geral >= 60;
    $("[data-prog-bar]").style.width = "100%";
    mostra("resultado", $("[data-r-num]"));
  }

  $("[data-refazer]").addEventListener("click", () => {
    respostas.fill(null);
    mostra("intro");
  });

  // Assinatura da Carta (Brevo), igual ao formulário do rodapé
  const form = raiz.querySelector("[data-diag-form]");
  const msg = form.querySelector(".diag__msg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mel = form.querySelector("[data-mel]");
    if (mel && mel.value) return;
    const email = form.querySelector('[name="EMAIL"]');
    if (!email.checkValidity()) return (msg.textContent = "Digite um e-mail válido.");
    if (!form.querySelector("[data-consent]").checked)
      return (msg.textContent = "Marque a concordância com a Política de Privacidade para continuar.");
    try {
      const dados = new FormData(form);
      dados.delete("site_url");
      await fetch(form.action, { method: "POST", body: dados, mode: "no-cors" });
      msg.textContent = "Pronto! Enviamos um e-mail para você confirmar a assinatura.";
      form.reset();
    } catch (err) {
      form.submit();
    }
  });
})();
