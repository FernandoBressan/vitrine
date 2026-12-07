// Configuração do site (Eleventy).
// Cada idioma tem a sua coleção de cartas: cartas_pt, cartas_en, cartas_es.

const LOCALES = { pt: "pt-BR", en: "en-US", es: "es-ES" };

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  for (const lang of Object.keys(LOCALES)) {
    eleventyConfig.addCollection(`cartas_${lang}`, (api) =>
      api
        .getFilteredByTag(`cartas_${lang}`)
        .sort((a, b) => b.date - a.date)
    );
  }

  // Data por extenso no idioma da página
  eleventyConfig.addFilter("dataLonga", (date, lang = "pt") =>
    new Intl.DateTimeFormat(LOCALES[lang], {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(date)
  );

  // Data curta (ex.: 30 nov)
  eleventyConfig.addFilter("dataCurta", (date, lang = "pt") =>
    new Intl.DateTimeFormat(LOCALES[lang], {
      day: "2-digit",
      month: "short",
      timeZone: "UTC",
    })
      .format(date)
      .replace(".", "")
  );

  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));

  // Cartas de um tema
  eleventyConfig.addFilter("temasComCartas", (temas, cartas) =>
    temas.filter((t) => (cartas || []).some((c) => c.data.tema === t))
  );
  eleventyConfig.addFilter("doTema", (cartas, tema) =>
    (cartas || []).filter((c) => c.data.tema === tema)
  );

  // Só as Cartas de Domingo (sem as séries como Pecuária Sustentável)
  eleventyConfig.addFilter("semSerie", (cartas) => (cartas || []).filter((c) => !c.data.serie));

  // Cartas escolhidas por chave, na ordem da lista (as que faltarem são ignoradas)
  eleventyConfig.addFilter("porChaves", (cartas, chaves) =>
    (chaves || []).map((k) => (cartas || []).find((c) => c.data.chave === k)).filter(Boolean)
  );

  // Outras cartas do mesmo tema (para "cartas relacionadas")
  eleventyConfig.addFilter("relacionadas", (cartas, url, tema, max = 3) => {
    const outras = (cartas || []).filter((c) => c.url !== url);
    const mesmas = outras.filter((c) => c.data.tema === tema);
    const resto = outras.filter((c) => c.data.tema !== tema);
    return [...mesmas, ...resto].slice(0, max);
  });

  // Link da mesma carta em outro idioma (pela chave "chave"), ou o início daquele idioma
  eleventyConfig.addFilter("traducao", (todas, chave, lang, inicio) => {
    if (!chave) return inicio;
    const achada = (todas || []).find(
      (p) => p.data.chave === chave && p.data.lang === lang
    );
    return achada ? achada.url : inicio;
  });

  // Proteção simples contra robôs: guarda e-mail e WhatsApp invertidos no HTML
  eleventyConfig.addFilter("reverso", (v) => String(v || "").split("").reverse().join(""));
  eleventyConfig.addFilter("partesEmail", (v) => {
    const [u, d] = String(v || "").split("@");
    return { u: u || "", d: d || "" };
  });

  // Tempo de leitura aproximado
  eleventyConfig.addFilter("minutosLeitura", (html) => {
    const palavras = String(html || "")
      .replace(/<[^>]+>/g, " ")
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.max(1, Math.round(palavras / 200));
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
