# Documentação e Conteúdo – Portfólio (Fase 1)
**Última atualização:** 16/12/2026

## Arquitetura de Arquivos
- `index.html` — Página principal (Hero, Skills, Sobre mim e Roadmap, Projetos recentes, Contato e Footer).
- `projetos.html` — Catálogo completo de projetos.
- `main.js` — Script da Home (menu mobile, fundo animado, scroll animations, cálculo de experiência, métricas via API do GitHub com cache, roadmap dinâmico e renderização dos 3 projetos recentes).
- `projetos.js` — Script da página de projetos (menu mobile, renderização completa do JSON e scroll animations).
- `dados.json` — Base de dados estruturada com todos os projetos publicados.
- `roadmap.json` — Base de dados com as etapas e status das trilhas de estudo (`Java`, `JavaScript`, `CSS3` e `HTML5`).
- `style.css` / `media-queries.css` — Estilização Mobile-First com paleta escura única (`#0E1C36`, `#0EAD69`, `#FFFFFF`, `#7D84B2`).

---

## ⚠️ Débito Técnico / Gargalo Conhecido (V2)

### Limite de Requisições da API Pública do GitHub (Problema N+1)
- **Cenário atual:** A função `buscarDadosGithub()` faz `1` requisição para o perfil, `1` para listar os repositórios e `1` requisição adicional para contar os commits de **cada** repositório público (`N + 2` chamadas por atualização).
- **O problema:** A API pública do GitHub (sem autenticação) limita o acesso a **60 requisições por hora por IP**. Quando a conta ultrapassar cerca de 58 repositórios públicos, uma única carga completa estourará esse limite (`403 Forbidden`), caindo nos valores de fallback (`4+` e `140+`).
- **Mitigação atual (V1):** Implementação de cache via `localStorage` válido por 1 hora + tratamento de erro via `try/catch` para manter a estabilidade visual do site.
- **Solução definitiva (V2 - Back-end Java):** Migrar a consulta do GitHub para uma API própria em Java usando um **Personal Access Token** (limite de 5.000 req/hora) ou a **API GraphQL do GitHub**, entregando repositórios e commits ao front-end em apenas **1 única requisição**.

---

## 1. Header (Navegação)
- **Marca / Logo:** João Tinoco
- **Links do menu:** Home · Skills · Sobre mim · Projetos recentes · Contato

---

## 2. Hero (Apresentação Principal)
- **Cargo (H1):** Desenvolvedor Full Stack
- **Resumo curto:** Desenvolvo sistemas web de ponta a ponta, conectando interfaces limpas a um back-end em Java com regras de negócio consistentes.
- **Botão principal (CTA):** Projetos
- **Botão secundário:** Me contate

### Métricas da Hero
- **Meses codando (`#tempoCodando`):** Calculado automaticamente a partir de `25/03/2026` (exibe meses até 11 e converte para `anos+` a partir de 12).
- **Projetos (`#totalProjetos`):** Contagem automática baseada no total de itens em `dados.json`.

---

## 3. Stack Principal (Skills)
Ícones armazenados em `assets/icons/tecnologias/`:
- **HTML5** (`html5.svg`)
- **CSS3** (`css3.svg`)
- **JavaScript** (`javascript.svg`)
- **Java** (`java.svg`)

---

## 4. Seção Sobre Mim & Roadmap de Estudos
- **Título da seção:** Sobre mim
- **Parágrafo principal:**
  > Sou João Pedro Tinoco Morais, estudante de Engenharia de Software (previsão de conclusão em 2028) com foco em desenvolvimento Full Stack. Tenho interesse genuíno em entender como os sistemas funcionam por baixo dos panos. Por isso, priorizo construir uma base técnica sólida e consolidar cada conceito na prática, escrevendo código limpo e bem estruturado.

### Métricas do GitHub (Integradas à seção)
- **Repositórios (`#totalRepositorios`):** Buscado dinamicamente na API do GitHub (`tinocojoao`) com animação de contagem e cache de 1h no `localStorage`.
- **Commits (`#totalCommits`):** Soma dinâmica dos commits públicos via API do GitHub com animação de contagem e cache de 1h no `localStorage`.

### Roadmap de Estudos (`#listaRoadmap`)
- **Trilhas interativas:** Abas para **Java** (trilha ativa inicial), **JavaScript**, **CSS3** e **HTML5**, carregadas dinamicamente de `roadmap.json`.
- **Etapas e status:** Cada etapa exibe status (`Superado`, `Foco Atual` ou `Próximo Passo`), número, título e descrição, com rolagem interna que centraliza automaticamente a etapa marcada como `Foco Atual`.

---

## 5. Seção de Projetos (Dinâmica via `dados.json`)
- **Home (`index.html`):** Exibe automaticamente os **3 projetos mais recentes** (`listaProjetos.slice(0, 3)`) com imagem (`loading="lazy"`), título, descrição, tags de tecnologias e links para **Código** e **Demo**, além do botão para ver o catálogo completo.
- **Catálogo (`projetos.html`):** Renderiza todos os projetos cadastrados em `dados.json`.

---

## 6. Seção de Contato
- **Título da seção:** Contato
- **Status:** *Desativada / Em desenvolvimento (aguardando implementação do back-end em Java na V2).*
- *(Chamada direta para oportunidades de estágio e networking)*

---

## 7. Footer (Rodapé)
- **Links Sociais (`assets/icons/redes/`):**
  - **GitHub:** `https://github.com/tinocojoao`
  - **Instagram:** `https://instagram.com/tinocojoao`
- **Texto:** Desenvolvido por João Pedro Tinoco Morais · 2026
