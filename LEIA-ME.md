# Painel responsivo de orçamento

Página web simples para comparar despesas com um teto de gastos. Você informa o limite e uma lista de valores, e o painel mostra o total gasto, o saldo e se o orçamento foi ultrapassado. O layout se adapta ao celular.

Projeto prático de front-end com **HTML, CSS e JavaScript puro**, sem frameworks, sem dependências e sem servidor externo. Todos os dados são fictícios e o cálculo acontece no próprio navegador.

**Demonstração:** https://caldasdante.github.io/Or-amentoResponsivo/

## Como usar

| Campo | Exemplo | O que significa |
|---|---|---|
| Teto (R$) | `1000` | Limite de gastos |
| Valores separados por vírgula | `120,230,450` | Despesas a somar |

Clique em **Conferir** ou pressione **Enter** em qualquer campo.

| Teto | Valores | Resultado |
|---|---|---|
| 1000 | 120,230,450 | Gasto R$ 800,00 · Saldo R$ 200,00 · Dentro do teto |
| 500 | 120,230,450 | Gasto R$ 800,00 · Saldo -R$ 300,00 · Acima do teto |
| 500 | abc | Mensagem: "Informe um número válido." |

Use **ponto** para centavos (`12.50`). A vírgula separa uma despesa da outra.

## Funcionalidades

- Cálculo de gasto total, saldo e situação (dentro ou acima do teto)
- Validação de entradas: rejeita campos vazios, texto no lugar de número, teto menor ou igual a zero e despesas negativas
- Valores formatados em reais com `Intl.NumberFormat`
- Atualização da tela sem recarregar a página
- Layout em duas colunas no desktop e uma coluna abaixo de 47 rem
- Acessibilidade: rótulos associados aos campos, tabela semântica, foco visível, área de status com `role="status"` e alvos de toque de pelo menos 44 px

## Estrutura

```
index.html   estrutura semântica da página
style.css    aparência e layout responsivo
app.mjs      liga o formulário ao cálculo e desenha a tabela
core.mjs     regras de cálculo e validação (sem acesso à tela)
check.mjs    testes automáticos das regras
```

A separação é intencional: `core.mjs` não conhece o DOM, então as regras podem ser testadas sem navegador.

## Como funciona

1. `app.mjs` lê a lista `fields` de `core.mjs` e cria um rótulo e um campo para cada item.
2. Ao enviar o formulário, `FormData` coleta os valores pelo atributo `name`.
3. `solve()` valida, calcula e devolve pares `[item, valor]`.
4. `render()` monta as linhas da tabela com `createElement` e `textContent`, sem `innerHTML`.
5. Se houver erro, a tabela é esvaziada e a mensagem aparece no status.

## Rodando localmente

Os módulos ECMAScript exigem um servidor local. Abrir o `index.html` com duplo clique não funciona.

```bash
# Linux/macOS
python3 -m http.server 8000 --bind 127.0.0.1

# Windows
py -m http.server 8000 --bind 127.0.0.1
```

Depois abra http://127.0.0.1:8000 no navegador.

## Testes

Com o Node.js instalado:

```bash
node check.mjs
```

Os testes cobrem o caso base, o caso com teto 500 e uma entrada inválida. Eles validam as regras de cálculo, mas não simulam teclado nem leitor de tela, que precisam ser conferidos manualmente.

## Próximos passos

- Mostrar a porcentagem gasta em uma barra de progresso, mantendo o valor em texto e sem cortar o percentual acima de 100%
- Adicionar testes para o uso normal e para o limite exato
- Testar o fluxo completo apenas com o teclado e com leitor de tela

