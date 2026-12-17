# Portfólio – João Pedro Tinoco Morais – Fase 2

*João Pedro Tinoco Morais · Projeto pessoal · Atualizado em 16/12/2026*

Esta fase acontece assim que eu concluir o meu curso atual de Java POO. Ela cobre a criação de um back-end em Java para processar o envio real das mensagens do formulário de contato e centralizar a consulta às métricas do GitHub, resolvendo o gargalo N+1 identificado na Fase 1.

## 1. Formulário de Contato: envio de mensagens

O formulário envia a mensagem do visitante direto para o meu e-mail, em quatro etapas:

1. **Captura e envio (front-end, HTML + JS):** quando o visitante preenche o formulário e clica em "Enviar", o JavaScript no `main.js` intercepta o envio padrão da página, pega os valores dos inputs (`nome`, `email` e `mensagem`), monta um objeto JSON e dispara uma requisição `POST` com `fetch()` para o endereço onde a API Java estará hospedada.
2. **Recebimento na rota (back-end, Java `HttpServer`):** a aplicação Java roda em um servidor na nuvem (como Render ou Railway), escutando uma porta HTTP pela classe nativa `com.sun.net.httpserver.HttpServer`. Quando o `POST` chega na rota `/contato`, o Java lê o JSON do corpo da requisição e instancia um objeto da classe `MensagemContato`, usando uma biblioteca como Gson ou Jackson.
3. **Autenticação e disparo (SMTP, Jakarta Mail):** um navegador ou código comum não pode simplesmente jogar um e-mail na minha caixa de entrada, senão qualquer pessoa enviaria spam. Por isso o Java usa a biblioteca Jakarta Mail para se conectar via SMTP ao servidor do Gmail (`smtp.gmail.com`, porta `587`), fazendo login com o meu e-mail e uma Senha de App, gerada nas configurações de segurança da conta Google.
4. **Entrega e confirmação:** autenticado no Gmail, o Java monta o e-mail (assunto, nome e e-mail do visitante no corpo do texto) e dispara para a minha própria caixa de entrada. Em seguida, a API devolve um status HTTP `200 OK` ao JavaScript, que exibe no portfólio a mensagem "Mensagem enviada com sucesso!".

## 2. Métricas do GitHub: solução do gargalo N+1

Na Fase 1, o front-end faz `N + 2` chamadas diretas à API pública do GitHub (limite de 60 req/hora por IP) para somar repositórios e commits. Na Fase 2, essa responsabilidade passa para o back-end em Java em três etapas:

1. **Requisição única (front-end, `main.js`):** em vez de iterar repositório por repositório no navegador do visitante, o `main.js` faz apenas **1 chamada `GET`** para a rota `/github` da minha própria API Java, mantendo o cache de 1h no `localStorage`.
2. **Consulta autenticada e agregação (back-end, Java):** ao receber o `GET` em `/github`, o servidor Java usa a classe `java.net.http.HttpClient` autenticada com um **Personal Access Token** do GitHub (salvo em variável de ambiente, elevando o limite para 5.000 req/hora) ou consulta a **API GraphQL do GitHub** para obter o total de repositórios e commits de uma só vez.
3. **Resposta enxuta em JSON:** o Java modela os dados na classe `MetricasGithub`, serializa com Gson (ou Jackson) e devolve ao front-end um JSON pronto (`{ "repositorios": X, "commits": Y }`) com status `200 OK`.

## Checklist da Fase 2

- [ ] **Projeto Java (NetBeans/IntelliJ):** criar o repositório da API, configurar o `HttpServer` com as rotas `/contato` (`POST`) e `/github` (`GET`), e modelar as classes `MensagemContato` e `MetricasGithub` (aplicando encapsulamento).
- [ ] **Dependências e segurança:** adicionar Gson (ou Jackson) e Jakarta Mail ao projeto, gerar a Senha de App do Gmail e o Personal Access Token do GitHub (ambos guardados como variáveis de ambiente, nunca direto no código).
- [ ] **Deploy do back-end:** subir a API em uma plataforma gratuita na nuvem (Render ou Railway) e configurar os cabeçalhos CORS para aceitar requisições vindas do domínio do meu GitHub Pages.
- [ ] **Ativação do contato e integração no front-end (`index.html`, `main.js` e `dados.json`):** reativar a seção de contato no `index.html`, programar o envio via `fetch()` (`POST /contato`) com feedback visual de sucesso/erro, apontar `buscarDadosGithub()` para a rota `GET /github` e cadastrar o repositório da API no `dados.json`.
