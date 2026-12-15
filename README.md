# CLLA-Store

Vitrine demonstrativa de celulares feita com React, TypeScript, Vite, React Router e Tailwind CSS. A demonstração roda no navegador, sem backend.

**[Abrir demonstração na Vercel](https://clla-store.vercel.app/)**

## O que dá para experimentar

- **Início → Produtos:** catálogo responsivo com seis aparelhos, imagens e preços fictícios.
- **Produtos → Carrinho:** adicionar itens, aumentar ou diminuir a quantidade, remover produtos e conferir o total.
- **Carrinho → Checkout → Confirmação:** revisar e concluir uma simulação, sem informar dados pessoais.

O carrinho fica em memória durante a navegação. Recarregar a página reinicia a sessão. Não há estoque, frete, cadastro, envio de pedido ou cobrança real. O iPhone 16 usa uma ilustração identificada no catálogo.

## Capturas da aplicação

| Início | Catálogo | Carrinho |
| --- | --- | --- |
| [![Página inicial](docs/screenshots/inicio.webp)](docs/screenshots/inicio.webp) | [![Catálogo de produtos](docs/screenshots/produtos.webp)](docs/screenshots/produtos.webp) | [![Carrinho com dois produtos](docs/screenshots/carrinho.webp)](docs/screenshots/carrinho.webp) |

Capturas do build local em Chromium, com produtos e preços de demonstração.

## Executar localmente

Use Node.js 24 LTS e npm. A aplicação está na pasta interna `CLLA-Store/`.

```sh
git clone https://github.com/LuccaChris/CLLA-Store.git
cd CLLA-Store/CLLA-Store
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite (normalmente `http://localhost:5173`).

| Comando | O que verifica ou executa |
| --- | --- |
| `npm test` | Regras de quantidade, remoção e totalização em centavos |
| `npm run lint` | Análise estática com ESLint |
| `npm run build` | Checagem TypeScript e geração da pasta `dist/` |
| `npm run preview` | Visualização local do build |

## Próximos passos

- Preservar o carrinho ao recarregar a página.
- Automatizar o teste de navegação completa no CI.
- Se o projeto evoluir para uma loja real, definir catálogo, estoque e pedidos no servidor antes de integrar pagamento.

## Licença

O repositório ainda não inclui um arquivo de licença. O README não presume uma licença MIT.

**Manutenção:** [LuccaChris](https://github.com/LuccaChris).
