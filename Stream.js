const API_KEY = '639352e059483320f78a2e7240c3132d';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

// FUNÇÃO DE DESENHO (Onde estavam os erros 38/42)
function renderizarFilmes(lista) {
    const grid = document.getElementById('grid-filmes');
    
    // Se o grid não existir, o JS avisa no console em vez de travar tudo
    if (!grid) {
        console.warn("Atenção: O ID 'grid-filmes' não foi encontrado no seu HTML.");
        return;
    }

    grid.innerHTML = ""; // Limpa a tela de forma segura

    lista.forEach(filme => {
        const foto = filme.poster_path ? IMG_URL + filme.poster_path : "https://via.placeholder.com/500x750?text=Sem+Poster";

        const card = `
            <div class="movie-card">
                <img src="${foto}" alt="${filme.title}">
                <div class="movie-card-info">
                    <h3>${filme.title}</h3>
                    <span>⭐ ${filme.vote_average.toFixed(1)}</span>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// BUSCA DE DADOS
async function buscarFilmes(url) {
    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        if (dados.results) {
            renderizarFilmes(dados.results);
        }
    } catch (erro) {
        console.error("Erro na busca:", erro);
    }
}

// INICIALIZAÇÃO SEGURA
document.addEventListener('DOMContentLoaded', () => {
    const inputBusca = document.getElementById('input-busca');

    // Carrega os populares ao abrir
    buscarFilmes(`${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&language=pt-BR`);

    // Ativa a busca ao digitar
    if (inputBusca) {
        inputBusca.addEventListener('input', (e) => {
            const termo = e.target.value;
            if (termo.trim() !== "") {
                buscarFilmes(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${termo}&language=pt-BR`);
            } else {
                buscarFilmes(`${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&language=pt-BR`);
            }
        });
    }
});