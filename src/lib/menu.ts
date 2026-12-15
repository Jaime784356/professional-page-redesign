export type MenuItem = { name: string; price: string; description?: string };
export type MenuSection = { id: string; title: string; note?: string; items: MenuItem[] };

export const chefPick = {
  name: "Steak tartar cortado a cuchillo",
  description: "Solomillo de vaca, yema curada en soja y tostas de masa madre",
  price: "18,00 €",
};

export const foodSections: MenuSection[] = [
  {
    id: "entrantes-frios",
    title: "Entrantes fríos",
    items: [
      { name: "Salmorejo cordobés", price: "8,50 €", description: "Huevo de codorniz y virutas de jamón ibérico" },
      { name: "Surtido de ibéricos", price: "16,00 €", description: "Jamón, lomo, chorizo y salchichón ibéricos con pan de cristal con tomate" },
      { name: "Ensaladilla de la casa", price: "9,00 €", description: "Con ventresca de bonito y piparras" },
      { name: "Tomate de temporada y burrata", price: "11,00 €", description: "Pesto de albahaca y piñones tostados" },
    ],
  },
  {
    id: "entrantes-calientes",
    title: "Entrantes calientes",
    items: [
      { name: "Crema de langostinos", price: "10,50 €", description: "Con langostinos salteados y picatostes" },
      { name: "Croquetas de jamón ibérico (6 uds.)", price: "9,50 €", description: "Bechamel cremosa, hechas cada día" },
      { name: "Alcachofas confitadas", price: "12,00 €", description: "Sobre crema de patata y aceite de trufa" },
      { name: "Huevos rotos con chistorra", price: "10,50 €", description: "Huevos camperos, patatas paja y cebolla caramelizada" },
    ],
  },
  {
    id: "arroces",
    title: "Arroces",
    note: "Mínimo 2 personas · precio por persona",
    items: [
      { name: "Arroz meloso de setas", price: "16,00 €", description: "Boletus, shiitake y lascas de parmesano" },
      { name: "Arroz negro con sepia", price: "15,00 €", description: "Fondo de pescado de roca y alioli suave" },
      { name: "Arroz con bogavante", price: "26,00 €", description: "El imprescindible de la casa: bogavante entero, fumet de marisco y sofrito de ñoras" },
    ],
  },
  {
    id: "pescados",
    title: "Pescados y mariscos",
    items: [
      { name: "Bacalao confitado", price: "19,00 €", description: "Sobre pisto manchego casero" },
      { name: "Lubina a la brasa", price: "21,00 €", description: "Verduras de la huerta salteadas" },
      { name: "Pulpo a la brasa", price: "22,00 €", description: "Parmentier de patata y pimentón de la Vera" },
    ],
  },
  {
    id: "carnes",
    title: "Carnes",
    items: [
      { name: "Pollo de corral asado", price: "15,50 €", description: "Al tomillo y limón, con patatas panaderas" },
      { name: "Solomillos de pollo con almendras", price: "12,50 €", description: "Con reducción de salsa de soja y patatas a lo pobre" },
      { name: "Carrilleras ibéricas al vino tinto", price: "18,00 €", description: "Guisadas a fuego lento, con puré de boniato asado" },
      { name: "Secreto ibérico a la brasa", price: "17,50 €", description: "Pimientos de Padrón y sal en escamas" },
      { name: "Chuletón madurado", price: "19,00 € / 150 g", description: "Vaca, pieza aprox. 1 kg · patatas fritas caseras" },
    ],
  },
  {
    id: "postres",
    title: "Postres",
    items: [
      { name: "Torrija caramelizada", price: "6,50 €" },
      { name: "Tarta de queso cremosa", price: "6,50 €" },
      { name: "Coulant de chocolate", price: "7,00 €" },
      { name: "Fruta de temporada", price: "4,50 €" },
    ],
  },
];

export const drinkSections: MenuSection[] = [
  {
    id: "aguas",
    title: "Aguas y refrescos",
    items: [
      { name: "Agua mineral (50 cl)", price: "2,50 €" },
      { name: "Agua con gas (50 cl)", price: "2,80 €" },
      { name: "Refrescos", price: "3,00 €" },
      { name: "Zumo de naranja natural", price: "3,80 €" },
      { name: "Limonada casera con hierbabuena", price: "3,50 €" },
    ],
  },
  {
    id: "cervezas",
    title: "Cervezas",
    items: [
      { name: "Caña", price: "2,50 €" },
      { name: "Doble", price: "3,50 €" },
      { name: "Tercio", price: "3,50 €" },
      { name: "Cerveza artesana madrileña", price: "4,50 €" },
      { name: "Cerveza sin alcohol", price: "3,00 €" },
    ],
  },
  {
    id: "cafes",
    title: "Cafés e infusiones",
    items: [
      { name: "Café solo o cortado", price: "1,70 €" },
      { name: "Café con leche", price: "2,00 €" },
      { name: "Café bombón", price: "2,20 €" },
      { name: "Capuchino", price: "2,80 €" },
      { name: "Café vienés", price: "3,00 €" },
      { name: "Infusiones", price: "2,00 €" },
      { name: "Carajillo", price: "2,80 €" },
    ],
  },
  {
    id: "blancos",
    title: "Vinos blancos",
    note: "Copa / botella",
    items: [
      { name: "Verdejo", price: "3,50 / 17,00 €", description: "D.O. Rueda" },
      { name: "Albariño", price: "4,50 / 24,00 €", description: "D.O. Rías Baixas" },
      { name: "Malvar", price: "4,00 / 20,00 €", description: "D.O. Vinos de Madrid" },
      { name: "Godello", price: "4,50 / 23,00 €", description: "D.O. Ribeira Sacra" },
      { name: "Chardonnay", price: "4,00 / 20,00 €", description: "D.O. Somontano" },
    ],
  },
  {
    id: "tintos",
    title: "Vinos tintos",
    note: "Copa / botella",
    items: [
      { name: "Tempranillo crianza", price: "4,00 / 20,00 €", description: "D.O.Ca. Rioja" },
      { name: "Tinto roble", price: "4,00 / 21,00 €", description: "D.O. Ribera del Duero" },
      { name: "Garnacha", price: "3,80 / 19,00 €", description: "D.O. Vinos de Madrid" },
      { name: "Viñas del Vero Roble", price: "4,50 / 16,00 €", description: "Cabernet Sauvignon y Merlot · D.O. Somontano" },
    ],
  },
  {
    id: "rosados",
    title: "Rosados y espumosos",
    note: "Copa / botella",
    items: [
      { name: "Rosado", price: "3,50 / 17,00 €", description: "D.O. Navarra" },
      { name: "Cava brut nature", price: "4,50 / 24,00 €", description: "D.O. Cava" },
    ],
  },
  {
    id: "licores",
    title: "Aperitivos y licores",
    items: [
      { name: "Vermut de grifo", price: "3,00 €" },
      { name: "Pacharán u orujo", price: "3,50 €" },
    ],
  },
];
