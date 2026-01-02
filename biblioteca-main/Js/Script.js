let livros = [];

function carregarLivros() {
  const salvos = localStorage.getItem('livrosBiblioteca');
  if (salvos) {
    livros = JSON.parse(salvos);
  }
  mostrarLivros();
}

function salvarLivros() {
  localStorage.setItem('livrosBiblioteca', JSON.stringify(livros));
}

function adicionarLivro(titulo, autor, ano, genero, capa) {
  const novoLivro = {
    titulo: titulo,
    autor: autor,
    ano: ano,
    genero: genero,
    capa: capa || 'imagens/livro-padrao.png'
  };
  livros.push(novoLivro);
  salvarLivros();
  mostrarLivros();
}
function mostrarLivros() {
  const galeria = document.querySelector('.galeria');
  if (!galeria) return; 

  galeria.innerHTML = '';

  const recentes = livros.slice(-8).reverse();

  recentes.forEach(livro => {
    const img = document.createElement('img');
    img.src = livro.capa;
    img.alt = livro.titulo;
    img.title = `${livro.titulo} - ${livro.autor}`;
    galeria.appendChild(img);
  });
}

window.onload = function() {
  carregarLivros();

  const form = document.querySelector('.form-adicionar');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const titulo = document.getElementById('titulo').value;
      const autor = document.getElementById('autor').value;
      const ano = document.getElementById('ano').value;
      const genero = document.getElementById('genero').value;
      const capa = document.getElementById('capa').value;

      adicionarLivro(titulo, autor, ano, genero, capa);

      alert('Livro adicionado com sucesso!');

      form.reset();

    });
  }
};