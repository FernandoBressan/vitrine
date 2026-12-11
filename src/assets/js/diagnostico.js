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

    ultimo = { geral, nivel, notas, forte, fraco, plano };
    prepararArquivos();
    $("[data-r-conversa]").hidden = geral >= 60;
    $("[data-prog-bar]").style.width = "100%";
    mostra("resultado", $("[data-r-num]"));
  }

  // ---------- Imagem e PDF do resultado (desenhados no navegador) ----------
  let ultimo = null;
  let arquivo = null; // { png: Blob, jpg: Blob }
  const guardarMsg = raiz.querySelector(".diag__guardar-msg");
  const COR = { fundo: "#faf8f4", tinta: "#1f2420", suave: "#4a4f49", linha: "#e8e5df", verde: "#3f5e3a", verdeCl: "#e6ece3", terra: "#9a5426" };
  const SERIF = '"Newsreader", Georgia, serif';
  const SANS = '"Inter", system-ui, sans-serif';

  const carregaLogo = () =>
    new Promise((ok) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = () => ok(null);
      img.src = "/assets/img/logo-192.png";
    });

  // Quebra o texto em linhas que cabem na largura; devolve a altura usada.
  function texto(ctx, t, x, y, larg, alt, maxLinhas = 99) {
    const palavras = String(t).split(" ");
    let linha = "", linhas = [];
    for (const p of palavras) {
      const teste = linha ? linha + " " + p : p;
      if (ctx.measureText(teste).width > larg && linha) {
        linhas.push(linha);
        linha = p;
      } else linha = teste;
    }
    if (linha) linhas.push(linha);
    if (linhas.length > maxLinhas) {
      linhas = linhas.slice(0, maxLinhas);
      linhas[maxLinhas - 1] = linhas[maxLinhas - 1].replace(/\s*\S*$/, "") + "…";
    }
    linhas.forEach((l, k) => ctx.fillText(l, x, y + k * alt));
    return linhas.length * alt;
  }

  function retangulo(ctx, x, y, w, h, r, cor) {
    ctx.fillStyle = cor;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
    ctx.fill();
  }

  async function desenhar() {
    const R = ultimo;
    const W = 1080, M = 90;
    const rasc = document.createElement("canvas");
    rasc.width = W;
    rasc.height = 2400;
    let ctx = rasc.getContext("2d");
    try {
      await Promise.all([document.fonts.load(`500 60px ${SERIF}`), document.fonts.load(`400 26px ${SANS}`), document.fonts.load(`600 26px ${SANS}`)]);
    } catch (e) { /* segue com a fonte de reserva */ }
    const logo = await carregaLogo();

    ctx.fillStyle = COR.fundo;
    ctx.fillRect(0, 0, W, rasc.height);
    ctx.textBaseline = "alphabetic";

    // Cabeçalho
    ctx.fillStyle = COR.terra;
    ctx.font = `600 24px ${SANS}`;
    ctx.fillText("MINI DIAGNÓSTICO GSE", M, 120);
    ctx.fillStyle = COR.tinta;
    ctx.font = `500 64px ${SERIF}`;
    ctx.fillText("Meu resultado", M, 200);

    // Anel da nota
    const cx = M + 140, cy = 400, raio = 125;
    ctx.lineWidth = 28;
    ctx.strokeStyle = COR.linha;
    ctx.beginPath(); ctx.arc(cx, cy, raio, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = COR.verde;
    ctx.beginPath(); ctx.arc(cx, cy, raio, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * R.geral) / 100); ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = COR.tinta;
    ctx.font = `500 96px ${SERIF}`;
    ctx.fillText(String(R.geral), cx, cy + 22);
    ctx.fillStyle = COR.suave;
    ctx.font = `400 24px ${SANS}`;
    ctx.fillText("de 100", cx, cy + 62);
    ctx.textAlign = "left";

    // Nível
    const nx = M + 330, nl = W - M - nx;
    ctx.fillStyle = COR.tinta;
    ctx.font = `500 46px ${SERIF}`;
    let y = 330 + texto(ctx, R.nivel.nome, nx, 330, nl, 54, 3);
    ctx.fillStyle = COR.suave;
    ctx.font = `400 25px ${SANS}`;
    texto(ctx, R.nivel.texto, nx, y + 10, nl, 36, 4);

    // Barras dos pilares
    y = 640;
    R.notas.forEach((n) => {
      ctx.fillStyle = COR.tinta;
      ctx.font = `400 28px ${SANS}`;
      ctx.fillText(n.nome, M, y);
      ctx.font = `600 28px ${SANS}`;
      ctx.textAlign = "right";
      ctx.fillText(`${n.v} / 100`, W - M, y);
      ctx.textAlign = "left";
      retangulo(ctx, M, y + 18, W - 2 * M, 16, 8, COR.linha);
      if (n.v > 0) retangulo(ctx, M, y + 18, Math.max(16, ((W - 2 * M) * n.v) / 100), 16, 8, n.v < 50 ? COR.terra : COR.verde);
      y += 92;
    });

    // Ponto forte
    if (R.forte.v !== R.fraco.v) {
      ctx.font = `400 25px ${SANS}`;
      const linhasPF = Math.min(3, Math.ceil(ctx.measureText("Ponto forte: " + R.forte.nome + ". " + R.forte.forte).width / (W - 2 * M - 56)) + 1);
      const hPF = 40 + linhasPF * 36;
      retangulo(ctx, M, y, W - 2 * M, hPF, 22, COR.verdeCl);
      ctx.fillStyle = COR.tinta;
      ctx.font = `600 25px ${SANS}`;
      ctx.fillText("Ponto forte: " + R.forte.nome, M + 28, y + 48);
      ctx.font = `400 25px ${SANS}`;
      texto(ctx, R.forte.forte, M + 28, y + 84, W - 2 * M - 56, 36, 2);
      y += hPF + 50;
    } else y += 20;

    // Plano
    ctx.fillStyle = COR.tinta;
    ctx.font = `500 40px ${SERIF}`;
    ctx.fillText("Por onde começar", M, y + 10);
    y += 56;
    R.plano.forEach((p, k) => {
      ctx.fillStyle = COR.tinta;
      ctx.font = `600 25px ${SANS}`;
      ctx.fillText(`${k + 1}. ${p.n.nome}`, M + 24, y + 28);
      ctx.fillStyle = COR.suave;
      ctx.font = `400 24px ${SANS}`;
      const hp = 46 + texto(ctx, p.t, M + 24, y + 64, W - 2 * M - 24, 33, 3);
      ctx.fillStyle = COR.terra;
      ctx.fillRect(M, y, 5, hp);
      y += hp + 26;
    });

    // Página final na altura certa, com o rodapé no fim
    const H = Math.max(1350, Math.round(y + 170));
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    ctx = c.getContext("2d");
    ctx.drawImage(rasc, 0, 0);
    ctx.fillStyle = COR.fundo;
    ctx.fillRect(0, H - 150, W, 150);

    // Rodapé
    ctx.fillStyle = COR.linha;
    ctx.fillRect(M, H - 130, W - 2 * M, 2);
    if (logo) ctx.drawImage(logo, M, H - 100, (logo.width / logo.height) * 56, 56);
    ctx.textAlign = "right";
    ctx.fillStyle = COR.suave;
    ctx.font = `400 22px ${SANS}`;
    ctx.fillText("Faça o seu diagnóstico gratuito:", W - M, H - 76);
    ctx.fillStyle = COR.verde;
    ctx.font = `600 24px ${SANS}`;
    ctx.fillText("fernandobressan.com.br/diagnostico", W - M, H - 44);
    ctx.textAlign = "left";

    const blob = (tipo, q) => new Promise((ok) => c.toBlob(ok, tipo, q));
    return { png: await blob("image/png"), jpg: await blob("image/jpeg", 0.92), w: W, h: H };
  }

  // PDF de uma página A4 com a imagem do resultado (sem bibliotecas).
  async function montarPdf(jpg, w, h) {
    const img = new Uint8Array(await jpg.arrayBuffer());
    const enc = new TextEncoder();
    const pw = 595, ph = 842, larg = 515, alt = Math.round((larg * h) / w);
    const x = Math.round((pw - larg) / 2), yy = Math.round((ph - alt) / 2);
    const conteudo = `q ${larg} 0 0 ${alt} ${x} ${yy} cm /Im0 Do Q`;
    const partes = [];
    const offs = [];
    let tam = 0;
    const add = (u) => { partes.push(u); tam += u.length; };
    add(enc.encode("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"));
    const obj = (n, corpo, bin) => {
      offs[n] = tam;
      add(enc.encode(`${n} 0 obj\n${corpo}`));
      if (bin) { add(bin); add(enc.encode("\nendstream")); }
      add(enc.encode("\nendobj\n"));
    };
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    obj(4, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`, img);
    obj(5, `<< /Length ${conteudo.length} >>\nstream\n`, enc.encode(conteudo));
    const xref = tam;
    let tab = "xref\n0 6\n0000000000 65535 f \n";
    for (let n = 1; n <= 5; n++) tab += String(offs[n]).padStart(10, "0") + " 00000 n \n";
    add(enc.encode(tab + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`));
    return new Blob(partes, { type: "application/pdf" });
  }

  const nomeArquivo = (ext) => `diagnostico-gse-${ultimo.geral}.${ext}`;
  const baixar = (blob, nome) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nome;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  async function prepararArquivos() {
    arquivo = null;
    const R = ultimo;
    const msg = `Fiz o Mini Diagnóstico GSE: nota ${R.geral} de 100, ${R.nivel.nome}. Faça o seu, é gratuito: https://fernandobressan.com.br/diagnostico/`;
    raiz.querySelector("[data-whats-link]").href = "https://wa.me/?text=" + encodeURIComponent(msg);
    try {
      arquivo = await desenhar();
      const f = new File([arquivo.png], nomeArquivo("png"), { type: "image/png" });
      const pode = navigator.canShare && navigator.canShare({ files: [f] });
      raiz.querySelector("[data-compartilhar]").hidden = !pode;
      raiz.querySelector("[data-whats-link]").classList.toggle("diag__acao--larga", !pode);
    } catch (e) {
      guardarMsg.textContent = "Não foi possível gerar a imagem neste navegador.";
    }
  }

  const pronto = async () => {
    for (let k = 0; !arquivo && k < 30; k++) await new Promise((r) => setTimeout(r, 100));
    return arquivo;
  };

  const avisa = (t) => {
    guardarMsg.textContent = t;
    clearTimeout(avisa.t);
    avisa.t = setTimeout(() => (guardarMsg.textContent = ""), 6000);
  };
  raiz.querySelector("[data-compartilhar]").addEventListener("click", async () => {
    if (!arquivo) return avisa("A imagem ainda está sendo preparada. Tente de novo em um instante.");
    const f = new File([arquivo.png], nomeArquivo("png"), { type: "image/png" });
    try {
      await navigator.share({ files: [f], text: "Meu resultado no Mini Diagnóstico GSE: fernandobressan.com.br/diagnostico" });
    } catch (e) {
      if (e && e.name === "AbortError") return; // a pessoa fechou a janela de compartilhar
      baixar(arquivo.png, nomeArquivo("png"));
      avisa("Este navegador não compartilhou a imagem, então ela foi baixada para você enviar.");
    }
  });
  raiz.querySelector("[data-baixar-img]").addEventListener("click", async () => {
    if (!(await pronto())) return avisa("Não foi possível gerar a imagem neste navegador.");
    baixar(arquivo.png, nomeArquivo("png"));
    avisa("Imagem baixada. Ela fica na pasta de downloads do seu aparelho.");
  });
  raiz.querySelector("[data-baixar-pdf]").addEventListener("click", async () => {
    if (!(await pronto())) return avisa("Não foi possível gerar o PDF neste navegador.");
    baixar(await montarPdf(arquivo.jpg, arquivo.w, arquivo.h), nomeArquivo("pdf"));
    avisa("PDF baixado. Ele fica na pasta de downloads do seu aparelho.");
  });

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
