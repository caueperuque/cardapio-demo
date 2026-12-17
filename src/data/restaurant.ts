/**
 * Tudo o que muda de um restaurante para outro fica neste arquivo:
 * nome, cores, horários, WhatsApp e o cardápio. O layout não precisa ser tocado.
 */

/** Ilustrações de exemplo disponíveis em src/components/dish-art.tsx. */
export type DishKind =
  | "iscas"
  | "frango"
  | "file"
  | "mandioca"
  | "torresmo"
  | "mista"
  | "bolinho"
  | "pastel"
  | "provolone"
  | "caldinho"
  | "burger"
  | "burgerCostela"
  | "sanduiche"
  | "chope"
  | "caipirinha"
  | "gin"
  | "lata"
  | "suco"
  | "agua"
  | "pudim"
  | "brownie";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** Preço em centavos, para não somar ponto flutuante. */
  price: number;
  /** Selo curto ao lado do nome: "Mais pedido", "Serve 2", "Novo". */
  tag?: string;
  /** Foto do prato, em /public (ex.: "/pratos/tilapia.jpg"). Tem prioridade sobre a ilustração. */
  image?: string;
  /** Ilustração de exemplo, usada na demonstração enquanto não há foto. */
  art?: DishKind;
  unavailable?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  note?: string;
  items: MenuItem[];
};

export type OpeningPeriod = {
  /** 0 = domingo … 6 = sábado. */
  days: number[];
  open: string;
  /** Pode passar da meia-noite: "01:00" fecha na madrugada do dia seguinte. */
  close: string;
};

export type ServiceMode = "retirada" | "entrega" | "mesa";

export type Restaurant = {
  name: string;
  kind: string;
  tagline: string;
  /** Foto do topo, em /public. Sem ela, a capa fica só com o nome. */
  cover?: { src: string; alt: string };
  address: string;
  city: string;
  /** Só dígitos, com DDI: é para onde o pedido é enviado. */
  whatsapp: string;
  instagram?: string;
  hours: OpeningPeriod[];
  hoursLabel: { days: string; time: string }[];
  serviceModes: ServiceMode[];
  deliveryNote: string;
  brand: { light: string; dark: string; onLight: string; onDark: string };
  categories: MenuCategory[];
};

export const restaurant: Restaurant = {
  name: "Quintal 18",
  kind: "Bar e petiscaria",
  tagline: "Porções para dividir, chope gelado e mesa no quintal.",
  cover: { src: "/capa/quintal.jpg", alt: "Luzes de varal acesas no quintal à noite" },
  address: "Rua das Palmeiras, 180 · Jardim Exemplo",
  city: "Presidente Prudente, SP",
  whatsapp: "5518996640040",
  instagram: "quintal18",
  hours: [
    { days: [2, 3, 4], open: "18:00", close: "23:30" },
    { days: [5, 6], open: "18:00", close: "01:00" },
    { days: [0], open: "11:30", close: "16:00" },
  ],
  hoursLabel: [
    { days: "Terça a quinta", time: "18h às 23h30" },
    { days: "Sexta e sábado", time: "18h à 1h" },
    { days: "Domingo", time: "11h30 às 16h" },
  ],
  serviceModes: ["mesa", "retirada", "entrega"],
  deliveryNote: "Taxa de entrega combinada pelo WhatsApp, conforme o bairro.",
  brand: { light: "#b4530a", dark: "#ff9f0a", onLight: "#ffffff", onDark: "#1d1300" },
  categories: [
    {
      id: "porcoes",
      name: "Porções",
      note: "Servem de duas a três pessoas.",
      items: [
        {
          id: "tilapia",
          art: "iscas",
          name: "Isca de tilápia",
          description: "Tilápia empanada na hora, limão e molho tártaro da casa.",
          price: 6490,
          tag: "Mais pedido",
        },
        {
          id: "frango-passarinho",
          art: "frango",
          name: "Frango à passarinho",
          description: "Sobrecoxa em cortes, alho dourado e salsinha.",
          price: 4990,
        },
        {
          id: "file-acebolado",
          art: "file",
          name: "Filé mignon acebolado",
          description: "Tiras de filé na chapa com cebola, acompanhadas de pão de alho.",
          price: 8990,
        },
        {
          id: "mandioca",
          art: "mandioca",
          name: "Mandioca frita",
          description: "Crocante por fora, macia por dentro, com manteiga de garrafa.",
          price: 2990,
        },
        {
          id: "torresmo",
          art: "torresmo",
          name: "Torresmo de rolo",
          description: "Barriga suína enrolada, pururucada e fatiada, com geleia de pimenta.",
          price: 5490,
          tag: "Novo",
        },
        {
          id: "porcao-da-casa",
          art: "mista",
          name: "Porção do Quintal",
          description: "Tilápia, frango, calabresa, mandioca e anéis de cebola.",
          price: 9990,
          tag: "Serve 4",
        },
      ],
    },
    {
      id: "petiscos",
      name: "Petiscos",
      items: [
        {
          id: "bolinho-costela",
          art: "bolinho",
          name: "Bolinho de costela",
          description: "Seis unidades, com maionese de alho assado.",
          price: 3690,
        },
        {
          id: "pastel",
          art: "pastel",
          name: "Pastéis sortidos",
          description: "Oito unidades: carne, queijo e palmito.",
          price: 3290,
        },
        {
          id: "provolone",
          art: "provolone",
          name: "Provolone na chapa",
          description: "Com orégano, azeite e torradas.",
          price: 3890,
        },
        {
          id: "caldinho-feijao",
          art: "caldinho",
          name: "Caldinho de feijão",
          description: "Com bacon crocante e cheiro-verde.",
          price: 1490,
        },
      ],
    },
    {
      id: "lanches",
      name: "Lanches",
      note: "Todos acompanham batata rústica.",
      items: [
        {
          id: "burger-quintal",
          art: "burger",
          name: "Burger do Quintal",
          description: "Blend de 160 g, queijo prato, cebola caramelizada e maionese da casa no pão brioche.",
          price: 3890,
          tag: "Mais pedido",
        },
        {
          id: "burger-costela",
          art: "burgerCostela",
          name: "Burger de costela",
          description: "Costela desfiada, cheddar, picles e barbecue.",
          price: 4290,
        },
        {
          id: "sanduiche-tilapia",
          art: "sanduiche",
          name: "Sanduíche de tilápia",
          description: "Filé empanado, alface, tomate e tártaro no pão francês.",
          price: 3490,
        },
      ],
    },
    {
      id: "bebidas",
      name: "Bebidas",
      items: [
        {
          id: "chope",
          art: "chope",
          name: "Chope pilsen",
          description: "Caneca de 400 ml.",
          price: 1290,
        },
        {
          id: "caipirinha",
          art: "caipirinha",
          name: "Caipirinha",
          description: "Limão, morango ou maracujá. Cachaça ou vodca.",
          price: 2190,
        },
        {
          id: "gin-tonica",
          art: "gin",
          name: "Gin tônica",
          description: "Com zimbro e fatia de laranja.",
          price: 2890,
        },
        {
          id: "refrigerante",
          art: "lata",
          name: "Refrigerante",
          description: "Lata de 350 ml.",
          price: 700,
        },
        {
          id: "suco",
          art: "suco",
          name: "Suco natural",
          description: "Laranja, limão ou abacaxi com hortelã. Copo de 400 ml.",
          price: 1190,
        },
        {
          id: "agua",
          art: "agua",
          name: "Água mineral",
          description: "Com ou sem gás, 500 ml.",
          price: 500,
        },
      ],
    },
    {
      id: "sobremesas",
      name: "Sobremesas",
      items: [
        {
          id: "pudim",
          art: "pudim",
          name: "Pudim de leite",
          description: "Fatia generosa, calda de caramelo.",
          price: 1490,
        },
        {
          id: "brownie",
          art: "brownie",
          name: "Brownie com sorvete",
          description: "Brownie morno, sorvete de creme e calda de chocolate.",
          price: 2190,
          unavailable: true,
        },
      ],
    },
  ],
};

export const allItems: MenuItem[] = restaurant.categories.flatMap((category) => category.items);
