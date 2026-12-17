# Portfólio – João Pedro Tinoco Morais – Fase 1

*João Pedro Tinoco Morais · Projeto pessoal · Atualizado em 16/12/2026*

## Visão geral

Projeto pessoal para montar o meu próprio portfólio. Este documento registra decisões técnicas, tecnologias, ferramentas e o checklist de entrega da Fase 1 (Front-end estático e dinâmico no cliente).

## Objetivo

O portfólio tem dois objetivos:

- **Vitrine de feitos e apresentação:** um espaço direto para quem entrar conhecer quem eu sou, minha trajetória na Engenharia de Software e ver na prática o que já construí, com os projetos organizados.
- **Laboratório prático de Front-end e JS:** usar o próprio desenvolvimento do portfólio para aplicar e fixar HTML5 semântico, CSS3 responsivo e JavaScript puro.

## 1. Tecnologias

- **HTML5:** estrutura o conteúdo das páginas (`index.html` e `projetos.html`) de forma semântica (cabeçalho, seções, roadmap, cards de projetos e rodapé).
- **CSS3:** cuida de toda a parte visual, da responsividade Mobile-First (`style.css` e `media-queries.css`), Flexbox/Grid e variáveis CSS no `:root` com a paleta única escura (`#0E1C36`, `#FFFFFF`, `#0EAD69` e `#7D84B2`).
- **JavaScript (puro / Vanilla):** dividido entre `main.js` (Home) e `projetos.js` (catálogo completo) para controlar o menu mobile, fundo animado de código, métricas dinâmicas via API do GitHub (com cache de 1h no `localStorage`), cálculo automático de meses codando, roadmap dinâmico (`roadmap.json`), leitura dinâmica de `dados.json` e animações de scroll (`IntersectionObserver`).

## 2. Ferramentas de Trabalho

- **Editor de código:** Visual Studio Code, com a extensão Live Server para acompanhar alterações em tempo real no navegador.
- **Versionamento e hospedagem:** Git / GitHub Desktop para controle de versão e GitHub Pages para hospedagem gratuita.
- **Edição de imagens:** GIMP, para recortar, redimensionar e otimizar assets visuais.
- **Planejamento visual e cores:** MockFlow (wireframe) e Coolors.co (definição da paleta escura e validação de contraste).

## Decisões

- **Arquitetura multi-página com bases JSON:** `index.html` exibe os 3 projetos mais recentes e `projetos.html` exibe o catálogo completo via `dados.json`, enquanto `roadmap.json` alimenta as trilhas interativas de estudo (`Java`, `JavaScript`, `CSS3` e `HTML5`).
- **Formulário de contato (Fase 1 → Fase 2):** na Fase 1 a seção de contato permanece em desenvolvimento / desativada; o processamento e envio real de mensagens será implementado na Fase 2 com uma API REST em Java.
- **Arquitetura Mobile-First:** layout projetado primeiro para telas de celular (`375px`) e expandido para tablet e desktop via `media-queries.css`.
- **Paleta única escura:** adoção definitiva de 4 cores (`#0E1C36` fundo, `#FFFFFF` texto, `#0EAD69` destaque e `#7D84B2` secundário/bordas), descartando a alternância de tema claro.
- **Ícones em SVG local:** arquivos `.svg` otimizados e organizados em subpastas (`assets/icons/interface/`, `redes/` e `tecnologias/`), sem dependência de bibliotecas externas.

## 3. Etapas de Desenvolvimento e Checklist (Fase 1)

O desenvolvimento da Fase 1 foi dividido em seis etapas sequenciais para organizar o escopo e validar cada entrega antes de avançar para a próxima. A integração do formulário de contato fica para a documentação da Fase 2 (API em Java).

| Etapa | Foco da etapa | Entregáveis práticos | Ferramenta principal |
| --- | --- | --- | --- |
| Etapa 1 | Planejamento visual e cores | Desenhar o esqueleto do site (Header, Hero, Skills, Sobre mim, Projetos, Contato, Footer), definir a paleta escura única e salvar os códigos hexadecimais. | MockFlow + Coolors.co |
| Etapa 2 | Setup, mídia e textos | Criar a estrutura de arquivos (`index.html`, `projetos.html`, `dados.json`, `roadmap.json`, `css/`, `js/`, `assets/`), otimizar imagens e definir estrutura e textos no `arquitetura.md`. | VS Code + GIMP |
| Etapa 3 | HTML semântico e base CSS | Escrever a estrutura HTML5 semântica, configurar o reset CSS, importar a fonte no Google Fonts e criar as variáveis `:root` com a paleta escura. | VS Code (Live Server) |
| Etapa 4 | Estilização Mobile-First | Estilizar todas as seções começando por `375px` com Flexbox/Grid: navegação, Hero, Skills, Sobre mim, cards de projetos, Contato e Footer. | VS Code (Live Server) |
| Etapa 5 | JavaScript e Responsividade | Implementar `main.js` e `projetos.js` (menu mobile, fundo animado, API do GitHub com cache, cálculo de tempo, leitura de `dados.json` e `roadmap.json`, e `IntersectionObserver`) e adaptar layout para tablet e desktop em `media-queries.css`. | VS Code (Live Server) |
| Etapa 6 | Revisão e deploy no ar | Revisar todo o código, subir o repositório pelo GitHub Desktop, ativar o GitHub Pages e testar a responsividade no celular em aba anônima. | GitHub Desktop + GitHub Pages |

### Checklist por etapa

#### Etapa 1 – Planejamento visual e cores
- [x] Desenhar o esqueleto do site (Header, Hero, Skills, Sobre mim, Projetos, Contato, Footer)
- [x] Definir a paleta escura única (4 cores)
- [x] Salvar os códigos hexadecimais no `:root`

#### Etapa 2 – Setup, mídia e textos
- [x] Criar a estrutura de arquivos (`index.html`, `projetos.html`, `dados.json`, `roadmap.json`, `css/`, `js/`, `assets/`)
- [x] Otimizar imagens e organizar ícones SVG locais
- [x] Documentar estrutura e textos reais em `arquitetura.md`

#### Etapa 3 – HTML semântico e base CSS
- [x] Escrever toda a estrutura HTML5 semântica com os textos reais
- [x] Configurar o CSS reset e importar a fonte no Google Fonts
- [x] Criar as variáveis `:root` com a paleta única escura

#### Etapa 4 – Estilização Mobile-First
- [x] Estilizar a barra de navegação para celular (`375px`)
- [x] Estilizar Hero, Skills e Sobre mim
- [x] Estilizar os cards de projetos (Home e página `projetos.html`)
- [x] Estilizar seção de Contato e Footer

#### Etapa 5 – JavaScript e Responsividade
- [x] Programar o menu mobile e fundo animado no `main.js`
- [x] Programar métricas dinâmicas (API do GitHub com cache + cálculo de meses codando)
- [x] Programar carregamento dinâmico via `dados.json`, `roadmap.json` e animações de scroll (`IntersectionObserver`)
- [x] Expandir o layout para tablet e desktop em `media-queries.css`

#### Etapa 6 – Revisão e deploy no ar
- [ ] Revisar leitura completa do `main.js`
- [ ] Subir o repositório pelo GitHub Desktop
- [ ] Ativar o GitHub Pages e testar no celular em aba anônima
