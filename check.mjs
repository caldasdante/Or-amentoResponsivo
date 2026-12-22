import assert from "node:assert/strict";
import { solve, fields } from "./core.mjs";
const base = Object.fromEntries(fields.map(([k, _, v]) => [k, v]));
assert.deepEqual(solve(base), [["Gasto", "R$ 800,00"], ["Saldo", "R$ 200,00"], ["Situação", "Dentro do teto"]]);
assert.deepEqual(solve({ ...base, ...{ "limite": "500" } }), [["Gasto", "R$ 800,00"], ["Saldo", "-R$ 300,00"], ["Situação", "Acima do teto"]]);
assert.throws(() => solve({ ...base, [fields[0][0]]: null }));
console.log("Padrão, alternativo e entrada inválida: OK");