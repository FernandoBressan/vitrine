# Fernando Bressan · site pessoal

Site de Fernando Bressan e acervo da **Carta de Domingo**, em português, inglês e espanhol.

## Onde fica cada coisa

| O quê | Arquivo |
|---|---|
| Cartas em português | `src/cartas/` |
| Cartas em inglês | `src/en/letters/` |
| Cartas em espanhol | `src/es/cartas/` |
| Textos do site (títulos, botões, trajetória, temas) | `src/_data/t.js` |
| Contatos, redes, números, MailerLite | `src/_data/site.js` |
| Cores, fontes e formatos | `src/assets/css/style.css` |
| Imagens | `src/assets/img/` |

## Como publicar uma Carta

Crie um arquivo `.md` na pasta do idioma, com este cabeçalho:

```markdown
---
title: "Título da carta"
resumo: "Uma frase que resume a carta."
date: 2026-12-06
tema: gestao
numero: "42"
chave: titulo-da-carta
---

Texto da carta em parágrafos.

> Uma frase em destaque vira citação.

## Um intertítulo
```

- **tema**: `gestao`, `pecuaria`, `esg`, `solo`, `lideranca` ou `mercado`
- **chave**: a mesma nas três versões da carta (PT, EN, ES), para o seletor de idioma levar à tradução certa
- **imagem** (opcional): `imagem: /assets/img/nome.jpg` e `imagemAlt: "descrição da foto"`

## Publicação

O site é gerado com [Eleventy](https://www.11ty.dev/) e publicado no GitHub Pages pela ação em `.github/workflows/deploy.yml` sempre que a ramificação `main` é atualizada.

Para ver no computador: `npm install` e depois `npm start`.

## Segurança e privacidade

- O site é estático: não tem login, banco de dados nem área administrativa.
- Uma política de segurança de conteúdo (CSP) só permite o que é do próprio site e o envio do formulário ao MailerLite.
- As fontes ficam em `src/assets/fonts` (sem Google Fonts), e o site não usa cookies nem rastreadores.
- E-mail e WhatsApp ficam invertidos no HTML e são montados no navegador, para dificultar a coleta por robôs.
- O formulário tem um campo invisível que barra inscrições automáticas.
- Política de privacidade em `/privacidade/`, `/en/privacy/` e `/es/privacidad/`.
- **Nunca** coloque senhas ou chaves de API neste repositório.
- O Dependabot (`.github/dependabot.yml`) sugere atualizações de segurança toda semana.
