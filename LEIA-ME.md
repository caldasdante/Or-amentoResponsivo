# Painel responsivo de orçamento
Organize valores e compare despesas com o teto em cartões legíveis no celular.

1. Extraia o ZIP. No terminal desta pasta, rode `py -m http.server 8000 --bind 127.0.0.1` (Windows) ou `python3 -m http.server 8000 --bind 127.0.0.1` (Linux/macOS).
2. Abra http://127.0.0.1:8000. Os módulos ES precisam do servidor local; não abra index.html diretamente como arquivo.
3. Com Node.js disponível, rode `node check.mjs` para testar a lógica de cálculo, sem abrir navegador.

Exemplo inicial: Gasto: R$ 800,00; Saldo: R$ 200,00; Situação: Dentro do teto
Altere limite = 500: Gasto: R$ 800,00; Saldo: -R$ 300,00; Situação: Acima do teto

Extensão proposta, não incluída no ZIP: Mostre a porcentagem gasta com barra, mas mantenha o valor em texto e não corte o percentual ao ultrapassar 100%.
Dados fictícios. Não há integração com serviços externos.
