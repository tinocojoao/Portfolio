// ==========================================================================
// 1. MENU MOBILE
// ==========================================================================
const botao = document.getElementById('botao');
const nav = document.getElementById('navegacao');

botao.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

nav.addEventListener('click', () => {
    nav.style.display = 'none';
});

// ==========================================================================
// 2. CARREGAMENTO DINÂMICO DOS PROJETOS
// ==========================================================================
async function carregarTodosProjetos() {
    const containerProjetos = document.getElementById('projetos-recentes');

    try {
        const resposta = await fetch('dados.json');
        if (!resposta.ok) throw new Error(resposta.status);
        const listaProjetos = await resposta.json();

        for (let i = 0; i < listaProjetos.length; i++) {
            const projeto = listaProjetos[i];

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

            containerProjetos.innerHTML += cardHTML;
        }

        ativarAnimacaoScroll();

    } catch (erro) {
        console.error('Erro ao carregar projetos:', erro);
    }
}

// ==========================================================================
// 3. ANIMAÇÃO DOS PROJETOS
// ==========================================================================
function ativarAnimacaoScroll() {
    const elementosEscondidos = document.querySelectorAll('.escondido');
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observador.unobserve(entrada.target);
            }
        });
    });

    elementosEscondidos.forEach((el) => observador.observe(el));
}

carregarTodosProjetos();
