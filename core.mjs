function number(x) {
  if (typeof x !== "string" || !x.trim() || !Number.isFinite(Number(x)))
    throw Error("Informe um número válido.");
  return Number(x);
}
const list = x => x.split(",").map(s => s.trim()).filter(Boolean);
const dinheiro = x => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(x);
export const fields = [["limite", "Teto (R$)", "1000"], ["itens", "Valores separados por vírgula", "120,230,450"]];
export function solve(f) {
  const teto = number(f.limite);
  const vals = list(f.itens).map(number);
  if (teto <= 0 || vals.some(v => v < 0)) throw Error("Revise os valores.");
  const gasto = vals.reduce((a, b) => a + b, 0);
  const saldo = teto - gasto;
  return [["Gasto", dinheiro(gasto)], ["Saldo", dinheiro(saldo)],
  ["Situação", saldo < 0 ? "Acima do teto" : "Dentro do teto"]];

  
}

export function percentual(f) {
  const gasto = list(f.itens).map(number).reduce((a, b) => a + b, 0);
  return gasto / number(f.limite) * 100;
}