import { solve, fields, percentual } from "./core.mjs"; const form = document.querySelector("form"), area = document.querySelector("#campos");
const saida = document.querySelector("#saida"), status = document.querySelector("#estado");
for (const [k, rotulo, valor] of fields) {
  const label = document.createElement("label");
  label.htmlFor = k; label.textContent = rotulo;
  const inp = document.createElement("input");
  inp.id = k; inp.name = k; inp.value = valor;
  area.append(label, inp);
}
function render(result) {
  const tbody = document.createElement("tbody");
  for (const [chave, valor] of result) {
    const linha = document.createElement("tr");
    const th = document.createElement("th"), td = document.createElement("td");
    th.scope = "row"; th.textContent = chave; td.textContent = valor;
    linha.append(th, td); tbody.append(linha);
  }
  saida.querySelector("tbody").replaceWith(tbody);
}
const barra = document.querySelector("#barra"), texto = document.querySelector("#percentual");

function renderBarra(p) {
  barra.hidden = p === null;
  if (p === null) { texto.textContent = ""; return; }
  barra.firstElementChild.style.width = `${Math.min(p, 100)}%`;
  barra.classList.toggle("estourou", p > 100);
  barra.setAttribute("aria-valuenow", Math.min(p, 100).toFixed(0));
  texto.textContent = `${p.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% do teto usado`;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  try {
    const dados = Object.fromEntries(new FormData(form));
    const result = solve(dados);
    render(result); renderBarra(percentual(dados));
    status.textContent = result.length ? "Resultado atualizado." : "Nenhum resultado.";
  } catch (err) { render([]); renderBarra(null); status.textContent = err.message; }
});
form.requestSubmit();