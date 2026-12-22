import { solve, fields } from "./core.mjs";
const form = document.querySelector("form"), area = document.querySelector("#campos");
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
form.addEventListener("submit", e => {
  e.preventDefault();
  try {
    const result = solve(Object.fromEntries(new FormData(form)));
    render(result); status.textContent = result.length ? "Resultado atualizado." : "Nenhum resultado.";
  } catch (err) { render([]); status.textContent = err.message; }
});
form.requestSubmit();
