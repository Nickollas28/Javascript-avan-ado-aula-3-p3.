const inputFilme = document.getElementById("inputFilme");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnAZ = document.getElementById("btnAZ");
const btnZA = document.getElementById("btnZA");
const busca = document.getElementById("busca");
const lista = document.getElementById("listaFilmes");

let filmes = [];
let ordemAtual = "AZ";

const renderizarLista = listaFiltrada => {
  lista.innerHTML = "";

  listaFiltrada.forEach(filme => {
    const li = document.createElement("li");
    li.textContent = filme.toUpperCase();
    lista.appendChild(li);
  });
};

const ordenar = tipo => {
  ordemAtual = tipo;

  filmes.sort((a, b) =>
    tipo === "AZ"
      ? a.localeCompare(b)
      : b.localeCompare(a)
  );

  atualizarBotoes();
  filtrarFilmes();
};

const filtrarFilmes = () => {
  const termo = busca.value.toLowerCase();

  const filtrados = filmes.filter(filme =>
    filme.toLowerCase().includes(termo)
  );

  renderizarLista(filtrados);
};

const adicionarFilme = () => {
  const nome = inputFilme.value.trim();

  if (nome === "") return;

  filmes.push(nome);
  ordenar(ordemAtual);
  inputFilme.value = "";
};

const atualizarBotoes = () => {
  btnAZ.classList.remove("ativo");
  btnZA.classList.remove("ativo");

  if (ordemAtual === "AZ") btnAZ.classList.add("ativo");
  else btnZA.classList.add("ativo");
};

btnAdicionar.addEventListener("click", adicionarFilme);
btnAZ.addEventListener("click", () => ordenar("AZ"));
btnZA.addEventListener("click", () => ordenar("ZA"));
busca.addEventListener("input", filtrarFilmes);
