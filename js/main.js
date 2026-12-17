// ==========================================
// 1. MENU MOBILE
// ==========================================

const botao = document.getElementById('botao');
const nav = document.getElementById('navegacao');

botao.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

nav.addEventListener('click', () => {
    nav.style.display = 'none';
});

// ==========================================
// 2. FUNDO ANIMADO DE CÓDIGO
// ==========================================

const containerFundo = document.getElementById('fundoAnimado');

if (containerFundo) {
    const elementos = [
        '</>', '{}', '01', '=>', '&&', '[]', '()', '/*', '*/', ';',
        { img: 'assets/icons/interface/code.svg' }
    ];

    const totalColunas = window.innerWidth < 768 ? 6 : 12;
    const itensPorColuna = 12;

    for (let c = 0; c < totalColunas; c++) {
        const coluna = document.createElement('div');
        coluna.classList.add('coluna-codigo');

        // c = posição da coluna | % 4 = limita a 4 grupos de ritmo | 1.1 = intervalo em segundos entre cada grupo
        const atrasoColuna = (c % 4) * 1.1;

        for (let i = 0; i < itensPorColuna; i++) {
            const item = document.createElement('span');
            item.classList.add('item-codigo');

            // Math.random() = decimal [0, 1) | * elementos.length = escala ao tamanho do array | Math.floor() = corta decimais para obter um índice inteiro
            const sorteado = elementos[Math.floor(Math.random() * elementos.length)];

            if (typeof sorteado === 'object' && sorteado.img) {
                const icone = document.createElement('img');
                icone.src = sorteado.img;
                icone.alt = '';
                item.appendChild(icone);
            } else {
                item.textContent = sorteado;
            }

           // i = posição vertical do item | 0.35 = intervalo em segundos entre cada degrau da descida
            const atrasoLinha = i * 0.35;
            item.style.animationDelay = `${(atrasoColuna + atrasoLinha).toFixed(2)}s`;

            coluna.appendChild(item);
        }

        containerFundo.appendChild(coluna);
    }
}

// ==========================================
// 3. ANIMAÇÕES DE ENTRADA AO ROLAR (SCROLL)
// ==========================================

const elementosEscondidos = document.querySelectorAll('.escondido')
const observador = new IntersectionObserver(verificarVisibilidade);

for (let i = 0; i < elementosEscondidos.length; i++) {
    observador.observe(elementosEscondidos[i]);
}

function verificarVisibilidade(entradas) {
    for (let i = 0; i < entradas.length; i++){
        if (entradas[i].isIntersecting) {
            entradas[i].target.classList.add('visivel');
            observador.unobserve(entradas[i].target);
        }
    }
}

const secaoHome = document.querySelector('section.home');

const observerHome = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            secaoHome.classList.add('animar-home');
            observerHome.unobserve(secaoHome);
        }
    });
}, { threshold: 0.2 });

observerHome.observe(secaoHome);

// ==========================================
// 4. CÁLCULO DE TEMPO DE EXPERIÊNCIA
// ==========================================

function calcularTempoCodando(){
    const inicio = new Date(2026, 2, 25);
    const hoje = new Date();

    // getFullYear() = ano completo (ex: 2026) | * 12 = converte a diferença de anos em meses | getMonth() = índice do mês de 0 a 11 (ex: Março = 2)
    let totalMeses = (hoje.getFullYear() - inicio.getFullYear()) * 12 + (hoje.getMonth() - inicio.getMonth());

    if(hoje.getDate() < inicio.getDate()) {
        totalMeses--;
    }

    const elementoTempo = document.getElementById('tempoCodando')

    if(totalMeses < 12) {
        elementoTempo.textContent = totalMeses;
    } else {

        // totalMeses = acumulado total de meses | / 12 = converte meses em anos | Math.floor() = descarta os meses quebrados mantendo só anos inteiros
        const anos = Math.floor(totalMeses / 12);
        elementoTempo.textContent =  `${anos}+`;
    }
}

calcularTempoCodando();

// ==========================================
// 5. CONTADOR ANIMADO E MÉTRICAS DO GITHUB
// ==========================================

function animarContagem(elemento, valorFinal, sufixo = '', duracao = 1500) {
    if (elemento.dataset.animado === 'true') return;
    elemento.dataset.animado = 'true';

    const inicio = performance.now();

    function atualizar(tempoAtual) {
        const progresso = Math.min((tempoAtual - inicio) / duracao, 1);
        const suavizado = 1 - Math.pow(1 - progresso, 3);
        const valorAtual = Math.floor(suavizado * valorFinal);

        elemento.textContent = valorAtual + sufixo;

        if (progresso < 1) {
            requestAnimationFrame(atualizar);
        } else {
            elemento.textContent = valorFinal + sufixo;
        }
    }

    requestAnimationFrame(atualizar);
}

function prepararMetrica(idElemento, valorBruto) {
    const elemento = document.getElementById(idElemento);
    if (!elemento) return;

    const texto = String(valorBruto);
    const numeroFinal = parseInt(texto, 10);
    const sufixo = texto.includes('+') ? '+' : '';

    elemento.dataset.alvo = numeroFinal;
    elemento.dataset.sufixo = sufixo;

    const cardPai = elemento.closest('.visivel');
    if (cardPai) {
        animarContagem(elemento, numeroFinal, sufixo);
    } else {
        elemento.textContent = '0';
    }
}

async function buscarDadosGithub() {
    const cacheSalvo = localStorage.getItem('dadosGithub');
    if (cacheSalvo) {
        const dadosCache = JSON.parse(cacheSalvo);
        const umaHora = 60 * 60 * 1000;

        if (Date.now() - dadosCache.timestamp < umaHora) {
            prepararMetrica('totalRepositorios', dadosCache.repos);
            prepararMetrica('totalCommits', dadosCache.commits);
            return;
        }
    }

    try {
        const respostaPerfil = await fetch('https://api.github.com/users/tinocojoao');
        if (!respostaPerfil.ok) throw new Error(respostaPerfil.status);
        const dadosPerfil = await respostaPerfil.json();

        prepararMetrica('totalRepositorios', dadosPerfil.public_repos);

        const respostaRepos = await fetch(dadosPerfil.repos_url);
        if (!respostaRepos.ok) throw new Error(respostaRepos.status);
        const listaRepos = await respostaRepos.json();

        let somaCommits = 0;

        for (let i = 0; i < listaRepos.length; i++) {
            const repo = listaRepos[i];
            const respostaCommits = await fetch(`https://api.github.com/repos/tinocojoao/${repo.name}/commits?per_page=100`);
            if (!respostaCommits.ok) throw new Error(respostaCommits.status);
            const listaCommits = await respostaCommits.json();

            somaCommits += listaCommits.length;
        }

        prepararMetrica('totalCommits', somaCommits);

        localStorage.setItem('dadosGithub', JSON.stringify({
            repos: dadosPerfil.public_repos,
            commits: somaCommits,
            timestamp: Date.now()
        }));
    } catch (erro) {
        console.error('Erro ao buscar dados do GitHub:', erro);
        prepararMetrica('totalRepositorios', '4+');
        prepararMetrica('totalCommits', '140+');
    }
}

const observerMetricas = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            const elemento = entrada.target;
            if (elemento.dataset.alvo) {
                animarContagem(
                    elemento,
                    Number(elemento.dataset.alvo),
                    elemento.dataset.sufixo || ''
                );
            }
            observerMetricas.unobserve(elemento);
        }
    });
}, { threshold: 0.3 });

observerMetricas.observe(document.getElementById('totalRepositorios'));
observerMetricas.observe(document.getElementById('totalCommits'));

buscarDadosGithub();

// ==========================================
// 6. ROADMAP DE ESTUDOS DINÂMICO (JSON)
// ==========================================

async function inicializarRoadmap() {
    const containerLista = document.getElementById('listaRoadmap');
    const botoesTrilha = document.querySelectorAll('.btn-trilha');
    if (!containerLista || botoesTrilha.length === 0) return;

    const rotulosStatus = {
        superado: 'Superado',
        atual: 'Foco Atual',
        proximo: 'Próximo Passo'
    };

    let dadosRoadmap = {};
    let trilhaAtiva = 'java';
    let jaAnimouEntrada = false;

    function centralizarEtapaAtual() {
        const etapaAtual = containerLista.querySelector('.etapa-roadmap.atual');
        if (!etapaAtual) return;

        containerLista.scrollTop = 0;

        setTimeout(() => {
            const posicaoCentral =
                etapaAtual.offsetTop -
                (containerLista.clientHeight / 2) +
                (etapaAtual.offsetHeight / 2);

            containerLista.scrollTo({
                top: Math.max(0, posicaoCentral),
                behavior: 'smooth'
            });
        }, 220);
    }

    function renderizarTrilha(nomeTrilha, rolarAteAtual = true) {
        const etapas = dadosRoadmap[nomeTrilha];
        if (!etapas) return;

        containerLista.innerHTML = '';

        etapas.forEach((etapa, indice) => {
            const cardEtapa = document.createElement('div');
            cardEtapa.classList.add('etapa-roadmap', etapa.status);

            cardEtapa.style.opacity = '0';
            cardEtapa.style.transform = 'translateY(12px)';

            cardEtapa.innerHTML = `
                <span class="tag-status">${rotulosStatus[etapa.status] || etapa.status}</span>
                <h4>${etapa.numero}. ${etapa.titulo}</h4>
                <p>${etapa.descricao}</p>
            `;

            containerLista.appendChild(cardEtapa);

            setTimeout(() => {
                cardEtapa.style.opacity = '';
                cardEtapa.style.transform = '';
            }, 60 * (indice + 1));
        });

        if (rolarAteAtual) {
            centralizarEtapaAtual();
        }
    }

    try {
        const resposta = await fetch('roadmap.json');
        if (!resposta.ok) throw new Error(resposta.status);
        dadosRoadmap = await resposta.json();

        renderizarTrilha(trilhaAtiva, false);

        const observerRoadmap = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting && !jaAnimouEntrada) {
                    jaAnimouEntrada = true;
                    centralizarEtapaAtual();
                    observerRoadmap.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.35 });

        observerRoadmap.observe(containerLista);

        botoesTrilha.forEach((botao) => {
            botao.addEventListener('click', () => {
                const novaTrilha = botao.dataset.trilha;
                if (novaTrilha === trilhaAtiva) return;

                trilhaAtiva = novaTrilha;

                botoesTrilha.forEach((btn) => {
                    btn.classList.remove('ativo');
                    btn.setAttribute('aria-selected', 'false');
                });

                botao.classList.add('ativo');
                botao.setAttribute('aria-selected', 'true');

                renderizarTrilha(trilhaAtiva, true);
            });
        });
    } catch (erro) {
        console.error('Erro ao carregar roadmap:', erro);
    }
}

inicializarRoadmap();

// ==========================================
// 7. CARREGAMENTO DE PROJETOS RECENTES (JSON)
// ==========================================

async function carregarProjetosHome() {
    try {
        const resposta = await fetch('dados.json');
        if (!resposta.ok) throw new Error(resposta.status);
        const listaProjetos = await resposta.json();

        const elementoTotalProjetos = document.getElementById('totalProjetos');
        if (elementoTotalProjetos) {
            elementoTotalProjetos.textContent = listaProjetos.length;
        }

        const containerRecentes = document.getElementById('listaProjetosRecentes');
        if (!containerRecentes) return;

        const recentes = listaProjetos.slice(0, 3);

        for (let i = 0; i < recentes.length; i++) {
            const projeto = recentes[i];

            let spansTecnologias = '';
            for (let j = 0; j < projeto.tecnologias.length; j++) {
                spansTecnologias += `<span>${projeto.tecnologias[j]}</span>`;
            }

            const cardHTML = `
                <article class="projeto escondido">
                    <img src="${projeto.imagem}" alt="" loading="lazy">

                    <div class="conteudo-projeto">
                        <h3>${projeto.titulo}</h3>
                        <p>${projeto.descricao}</p>

                        <div class="tecnologias-utilizadas">
                            ${spansTecnologias}
                        </div>

                        <div class="links-projeto">
                            <a href="${projeto.codigo}" target="_blank" rel="noopener noreferrer">Código</a>
                            <a href="${projeto.demo}" target="_blank" rel="noopener noreferrer">Demo</a>
                        </div>
                    </div>
                </article>
            `;

            containerRecentes.innerHTML += cardHTML;
        }

        const novosCards = containerRecentes.querySelectorAll('.escondido');
        novosCards.forEach((card) => observador.observe(card));

    } catch (erro) {
        console.error('Erro ao carregar projetos na Home:', erro);
    }
}

carregarProjetosHome();

