# Cardápio digital — demonstração

Demonstração de cardápio digital da BM Softwares: o cliente vê o cardápio no celular, monta o pedido e envia pronto pelo WhatsApp do restaurante. O restaurante "Quintal 18" é fictício.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Como adaptar para um restaurante

Tudo o que muda de um restaurante para outro está em `src/data/restaurant.ts`:

- `name`, `kind`, `tagline`, `address`, `city`
- `whatsapp`: número que recebe os pedidos, só dígitos, com DDI (ex.: `5518999999999`)
- `cover`: foto do topo, em `public/capa/` (sem ela, a capa fica só com o nome)
- `hours` e `hoursLabel`: horários usados no selo "Aberto" e no texto
- `serviceModes`: quais opções aparecem no pedido (`mesa`, `retirada`, `entrega`)
- `brand`: cor de destaque no tema claro e no escuro
- `categories`: categorias e itens, com preço em centavos

Para mostrar foto em um item, coloque a imagem em `public/pratos/` e preencha `image` (ex.: `"/pratos/tilapia.jpg"`). Itens sem foto aparecem só com texto.

## Estrutura

```
src/
  app/          layout, página e estilos globais
  components/   cabeçalho, capa, cardápio, barra e tela do pedido
  data/         restaurant.ts (conteúdo do restaurante)
  lib/          carrinho, montagem do pedido, horários e formatação
```

- O pedido fica salvo no navegador do cliente (`localStorage`) e não passa por servidor.
- O envio abre o WhatsApp com a mensagem pronta; quem envia é o cliente.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS e next-themes.
