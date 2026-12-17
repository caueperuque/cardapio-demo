import type { Lang } from "@/lib/lang-store";
import { restaurant, type MenuCategory, type MenuItem } from "./restaurant";

/**
 * Traduções do conteúdo do restaurante. O português é o original, em restaurant.ts;
 * o que não tiver tradução aqui aparece em português.
 */
type ItemText = { name: string; description: string; tag?: string };
type CategoryText = { name: string; note?: string };
type Content = {
  kind: string;
  tagline: string;
  deliveryNote: string;
  hoursLabel: { days: string; time: string }[];
  categories: Record<string, CategoryText>;
  items: Record<string, ItemText>;
};

const es: Content = {
  kind: "Bar y picadas",
  tagline: "Porciones para compartir, cerveza tirada bien fría y mesas en el patio.",
  deliveryNote: "El costo de envío se acuerda por WhatsApp, según el barrio.",
  hoursLabel: [
    { days: "Martes a jueves", time: "18 a 23:30 h" },
    { days: "Viernes y sábado", time: "18 a 1 h" },
    { days: "Domingo", time: "11:30 a 16 h" },
  ],
  categories: {
    porcoes: { name: "Porciones", note: "Para dos o tres personas." },
    petiscos: { name: "Picadas" },
    lanches: { name: "Sándwiches", note: "Todos vienen con papas rústicas." },
    bebidas: { name: "Bebidas" },
    sobremesas: { name: "Postres" },
  },
  items: {
    tilapia: { name: "Bastones de tilapia", description: "Tilapia rebozada al momento, limón y salsa tártara de la casa.", tag: "Más pedido" },
    "frango-passarinho": { name: "Pollo frito en trozos", description: "Muslo en trozos, ajo dorado y perejil." },
    "file-acebolado": { name: "Lomo encebollado", description: "Tiras de lomo a la plancha con cebolla, con pan de ajo." },
    mandioca: { name: "Mandioca frita", description: "Crocante por fuera, tierna por dentro, con manteca clarificada." },
    torresmo: { name: "Torreznos en rollo", description: "Panceta de cerdo enrollada, crocante y en rodajas, con jalea de ají.", tag: "Nuevo" },
    "porcao-da-casa": { name: "Porción del Quintal", description: "Tilapia, pollo, chorizo, mandioca y aros de cebolla.", tag: "Para 4" },
    "bolinho-costela": { name: "Croquetas de costilla", description: "Seis unidades, con mayonesa de ajo asado." },
    pastel: { name: "Empanaditas fritas surtidas", description: "Ocho unidades: carne, queso y palmito." },
    provolone: { name: "Provolone a la plancha", description: "Con orégano, aceite de oliva y tostadas." },
    "caldinho-feijao": { name: "Caldito de porotos", description: "Con panceta crocante y cebollín." },
    "burger-quintal": { name: "Burger del Quintal", description: "Medallón de 160 g, queso, cebolla caramelizada y mayonesa de la casa en pan brioche.", tag: "Más pedido" },
    "burger-costela": { name: "Burger de costilla", description: "Costilla desmechada, cheddar, pepinillos y barbacoa." },
    "sanduiche-tilapia": { name: "Sándwich de tilapia", description: "Filete rebozado, lechuga, tomate y tártara en pan francés." },
    chope: { name: "Cerveza tirada pilsen", description: "Jarra de 400 ml." },
    caipirinha: { name: "Caipirinha", description: "Lima, frutilla o maracuyá. Con cachaza o vodka." },
    "gin-tonica": { name: "Gin tonic", description: "Con enebro y rodaja de naranja." },
    refrigerante: { name: "Gaseosa", description: "Lata de 350 ml." },
    suco: { name: "Jugo natural", description: "Naranja, limón o ananá con menta. Vaso de 400 ml." },
    agua: { name: "Agua mineral", description: "Con o sin gas, 500 ml." },
    pudim: { name: "Flan de leche", description: "Porción generosa, con caramelo." },
    brownie: { name: "Brownie con helado", description: "Brownie tibio, helado de crema y salsa de chocolate." },
  },
};

const en: Content = {
  kind: "Bar and small plates",
  tagline: "Plates to share, ice-cold draft beer and tables in the backyard.",
  deliveryNote: "Delivery fee is agreed on WhatsApp, depending on the neighborhood.",
  hoursLabel: [
    { days: "Tuesday to Thursday", time: "6 pm to 11:30 pm" },
    { days: "Friday and Saturday", time: "6 pm to 1 am" },
    { days: "Sunday", time: "11:30 am to 4 pm" },
  ],
  categories: {
    porcoes: { name: "Sharing plates", note: "Serve two to three people." },
    petiscos: { name: "Snacks" },
    lanches: { name: "Burgers and sandwiches", note: "All served with rustic fries." },
    bebidas: { name: "Drinks" },
    sobremesas: { name: "Desserts" },
  },
  items: {
    tilapia: { name: "Tilapia strips", description: "Tilapia breaded to order, lime and house tartar sauce.", tag: "Most ordered" },
    "frango-passarinho": { name: "Crispy fried chicken", description: "Bone-in chicken pieces, golden garlic and parsley." },
    "file-acebolado": { name: "Tenderloin with onions", description: "Griddled tenderloin strips with onions, served with garlic bread." },
    mandioca: { name: "Fried cassava", description: "Crisp outside, soft inside, with clarified butter." },
    torresmo: { name: "Rolled pork crackling", description: "Rolled pork belly, crackled and sliced, with chili jelly.", tag: "New" },
    "porcao-da-casa": { name: "Quintal platter", description: "Tilapia, chicken, sausage, cassava and onion rings.", tag: "Serves 4" },
    "bolinho-costela": { name: "Beef rib croquettes", description: "Six pieces, with roasted garlic mayo." },
    pastel: { name: "Assorted fried pastries", description: "Eight pieces: beef, cheese and heart of palm." },
    provolone: { name: "Griddled provolone", description: "With oregano, olive oil and toast." },
    "caldinho-feijao": { name: "Bean broth", description: "With crispy bacon and chives." },
    "burger-quintal": { name: "Quintal burger", description: "160 g patty, cheese, caramelized onions and house mayo on a brioche bun.", tag: "Most ordered" },
    "burger-costela": { name: "Beef rib burger", description: "Pulled beef rib, cheddar, pickles and barbecue sauce." },
    "sanduiche-tilapia": { name: "Tilapia sandwich", description: "Breaded fillet, lettuce, tomato and tartar sauce on a crusty roll." },
    chope: { name: "Draft pilsner", description: "400 ml mug." },
    caipirinha: { name: "Caipirinha", description: "Lime, strawberry or passion fruit. With cachaça or vodka." },
    "gin-tonica": { name: "Gin and tonic", description: "With juniper and a slice of orange." },
    refrigerante: { name: "Soda", description: "350 ml can." },
    suco: { name: "Fresh juice", description: "Orange, lime or pineapple with mint. 400 ml glass." },
    agua: { name: "Mineral water", description: "Still or sparkling, 500 ml." },
    pudim: { name: "Milk flan", description: "A generous slice with caramel sauce." },
    brownie: { name: "Brownie with ice cream", description: "Warm brownie, vanilla ice cream and chocolate sauce." },
  },
};

const contents: Partial<Record<Lang, Content>> = { es, en };

const seedItems = new Map(restaurant.categories.flatMap((category) => category.items).map((item) => [item.id, item]));

/**
 * Texto do item no idioma pedido. A tradução só vale enquanto o original não mudou: se o dono
 * editou o nome ou a descrição no painel, mostra o que ele escreveu em vez de uma tradução velha.
 */
export const itemText = (item: MenuItem, lang: Lang): ItemText => {
  const original = { name: item.name, description: item.description, tag: item.tag };
  const translated = contents[lang]?.items[item.id];
  const seed = seedItems.get(item.id);
  if (!translated || !seed || seed.name !== item.name || seed.description !== item.description) return original;

  return { ...translated, tag: seed.tag === item.tag ? translated.tag : item.tag };
};

export const categoryText = (category: MenuCategory, lang: Lang): CategoryText =>
  contents[lang]?.categories[category.id] ?? { name: category.name, note: category.note };

export const restaurantText = (lang: Lang) => {
  const content = contents[lang];
  return {
    kind: content?.kind ?? restaurant.kind,
    tagline: content?.tagline ?? restaurant.tagline,
    deliveryNote: content?.deliveryNote ?? restaurant.deliveryNote,
    hoursLabel: content?.hoursLabel ?? restaurant.hoursLabel,
  };
};
