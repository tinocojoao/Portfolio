# 💻 Portfólio Pessoal — João Pedro Tinoco Morais

> **Status do projeto:** Em evolução contínua (MVP publicado para testes reais em diferentes dispositivos).

Este repositório reúne o código-fonte do meu portfólio pessoal, desenvolvido com o objetivo de centralizar meus projetos práticos, minha trajetória acadêmica em **Engenharia de Software** e a minha evolução rumo ao desenvolvimento **Full Stack**.

Mais do que uma vitrine visual, este projeto foi construído como um laboratório prático de base sólida: priorizei entender como as coisas funcionam por baixo dos panos em **HTML5, CSS3 e JavaScript puro**, aplicando organização de arquitetura, consumo e blindagem de APIs, responsividade real (Mobile First) e controle rigoroso de estilo.

---

## 🌐 Demonstração Online (GitHub Pages)

O projeto está hospedado diretamente via **GitHub Pages** a partir da raiz do repositório:

* **Página Principal (Portfólio):** [Acessar site](https://tinocojoao.github.io/Portfolio/)
* **Página Secundária (Catálogo de Projetos):** [Acessar projetos](https://tinocojoao.github.io/Portfolio/projetos.html)

---

## 🛠️ O que foi feito e aplicado na prática

### JavaScript Puro & Consumo de APIs
* **Consumo da API do GitHub:** busca dinâmica de métricas reais (total de repositórios e commits) com `fetch` e tratamento assíncrono.
* **Blindagem e tratamento de erros:** uso de `try/catch` para evitar que falhas de rede, limite de requisições da API ou respostas inesperadas quebrem a interface.
* **Roadmap dinâmico em JSON:** trilha de estudos das tecnologias (`Java`, `JavaScript`, `CSS3`, `HTML5`) carregada e renderizada dinamicamente, facilitando manutenção e atualização de status (`superado`, `atual`, `proximo`).
* **Interações de UI:** contadores animados (*count-up*), navegação por abas e menu responsivo feitos sem depender de bibliotecas externas.

### HTML5, CSS3 & Arquitetura Visual
* **Mobile First e responsividade real:** layout adaptado para mobile (`375px`), tablet e desktop com Flexbox e CSS Grid.
* **Grid dinâmico de projetos com `:has()`:** seletor CSS moderno para centralizar os cards automaticamente no desktop enquanto há menos de 3 projetos cadastrados, mantendo a largura padrão de cada card sem precisar de classes extras no CSS.
* **Identidade visual consistente:** paleta dark mode minimalista de 4 cores (`#0E1C36`, `#FFFFFF`, `#0EAD69`, `#7D84B2`) com gradientes radiais padronizados entre as seções.
* **Organização de propriedades CSS:** todas as folhas de estilo seguem uma ordem rigorosa de escrita para facilitar leitura e manutenção:
  1. Layout e posicionamento 
  2. Box model 
  3. Tipografia e listas 
  4. Visual, cores e efeitos 
* **Código comentado por seções:** separação clara por blocos e marcações explícitas (como `/* [TEMPORÁRIO] */`) para facilitar remoções futuras.

---

## 📚 Documentação Técnica (`docs/`)

Para manter este `README` objetivo, os detalhes mais profundos sobre decisões técnicas, histórico de desenvolvimento (**Fase 1**, **Fase 2**) e arquitetura do projeto estão organizados na pasta de documentação:

* **Arquitetura e Fases do Projeto:** acesse a pasta [`/docs`](./docs) no repositório.

---

## ⚠️ Pontos Conhecidos & Próximos Passos

Como estou publicando esta versão inicial para validar a experiência real em celular, tablet e PC, alguns pontos já estão mapeados para lapidação:

* **Formulário de contato inativo:** a seção de contato ainda está sem envio real porque o objetivo é integrá-la a uma API de back-end em **Java** quando eu avançar nos estudos de POO e REST.
* **Coleção de projetos incompleta:** no momento apenas o card do próprio portfólio está listado; à medida que novos projetos forem concluídos, os 3 espaços no desktop serão preenchidos e o bloco CSS temporário com `:has()` será removido.
* **Paginação de projetos:** implementar a opção de carregar mais projetos via JavaScript quando o catálogo ultrapassar 6 repositórios.
* **Refino visual:** revisar proporções e espaçamentos finos e testar ajustes após feedback de uso real.

---

## 👨‍💻 Autor

Desenvolvido por **João Pedro Tinoco Morais** — estudante de **Engenharia de Software** (previsão de conclusão em 2028).

* **GitHub:** [github.com/tinocojoao](https://github.com/tinocojoao)
