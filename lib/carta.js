// Carta real, tomada del PDF que nos pasó el restaurante.
// Precios en euros. Si cambian en el local, se cambian aquí.

export const CARTA = [
  {
    grupo: 'Entrantes',
    platos: [
      { nombre: 'Croquetrolls', precio: '11,50', desc: 'Surtido de croquetas caseras de pulled pork, jamón y chorizo picante.' },
      { nombre: 'Alitas de Fénix', precio: '10,50', desc: 'Alitas de pollo a baja temperatura, marinadas y salteadas en salsa de naranja.' },
      { nombre: 'Nachos del Destino', precio: '10,50', desc: 'Nachos caseros con salsa de cheddar, bacon ahumado y jalapeño. Sin gluten y con opción vegana.' },
      { nombre: 'Paapas Smigol', precio: '10,50', desc: 'Patatas fritas caseras con pulled pork y barbacoa de uva.' },
      { nombre: 'Patatas Dracaris', precio: '10,50', desc: 'Patatas fritas caseras con chili con carne. Sin gluten.' },
    ],
  },
  {
    grupo: 'Ensaladas',
    platos: [
      { nombre: 'Ensalada Élfica', precio: '12,60', desc: 'Mezclum con bits de bacon, cherry, manzana, uva, queso y salsa Rivendel.' },
      { nombre: 'Ensalada Herbología', precio: '12,60', desc: 'Mezclum, canónigos, rúcula, jamón crujiente, queso azul y salsa ajo-miel.' },
      { nombre: 'Ensalada Madriguera', precio: '9,50', desc: 'Rúcula con ceviche de tomate rosa, salteado de setas y cebolla caramelizada.' },
    ],
  },
  {
    grupo: 'Principales',
    platos: [
      { nombre: 'Godric', precio: '14,40', desc: 'Ternera del Pirineo en pan de patata rojo, cheddar, bacon ahumado, cebolla caramelizada y salsa Harrys.' },
      { nombre: 'La Innombrable', precio: '14,40', desc: 'Ternera del Pirineo en brioche negro, emmental, jamón crujiente, guacamole y jalapeño.' },
      { nombre: 'Corvo', precio: '14,40', desc: 'Contramuslo rebozado en pan de patata, rulo de cabra, panceta curada y salsa Rowina.' },
      { nombre: 'Huflepork', precio: '14,40', desc: 'Hamburguesa de chorizo en pan de patata, pulled pork y barbacoa de uva casera.' },
      { nombre: 'Patronus', precio: '15,90', desc: 'Hamburguesa de ciervo en brioche negro, rulo de vaca madurado y mermelada de melocotón.' },
      { nombre: 'Comarca', precio: '14,40', desc: 'Hamburguesa de alubias, pimiento y harina de arroz, con rúcula, setas y guacamole.' },
      { nombre: 'Cachopotter', precio: '14,40', desc: 'Cachopo de ternera, jamón de Teruel y queso ahumado.' },
    ],
  },
  {
    grupo: 'Postres',
    platos: [
      { nombre: 'Torrija Umbridge', precio: '5,90', desc: 'Torrija de pan de leche, mermelada de fresa y toffee de manzana.' },
      { nombre: 'Gofre Lix Felicis', precio: '5,90', desc: 'Gofre con galleta lotus, crema de lotus y helado de vainilla.' },
    ],
  },
];

// La barra. `color` y `brillo` tiñen el caldero al tocar la bebida. `imagen`
// es el recortable de public/recortables/ (sin extensión) en el que se
// convierte el objeto flotante: mientras una bebida no la tenga, el objeto
// no cambia y solo cambia el color.
export const BARRA = [
  {
    id: 'belladona',
    imagen: 'coctel-belladona',
    nombre: 'Esencia de Bella Dona',
    precio: '10,00',
    color: '#3fdc6a',
    brillo: '#b4f7c4',
    desc: 'Midori, vodka, licor de manzana, lima y zumo de manzana. Versión sin alcohol disponible.',
  },
  {
    id: 'sirena',
    imagen: 'coctel-sirena',
    nombre: 'Extracto de Sirena',
    precio: '10,00',
    color: '#27c4d9',
    brillo: '#b0f1f8',
    desc: 'Vodka de fresa, lima, curaçao, escamas de sirena y nata. Versión sin alcohol disponible.',
  },
  {
    id: 'matalobos',
    imagen: 'coctel-matalobos',
    nombre: 'Poción Matalobos',
    precio: '10,00',
    color: '#b8621b',
    brillo: '#f0b676',
    desc: 'Ron Kraken, lima y ginger beer. Solo con alcohol.',
  },
  {
    id: 'purpura',
    imagen: 'coctel-purpura',
    nombre: 'Suerte Púrpura',
    precio: '10,00',
    color: '#9a45ff',
    brillo: '#d2b0ff',
    desc: 'Poción cambiacolor: ginebra macerada en té de mariposa, tónica y sirope de arándanos.',
  },
  {
    id: 'seleccionador',
    imagen: 'coctel-seleccionador',
    nombre: 'El Seleccionador',
    precio: '10,00',
    color: '#ff6a3c',
    brillo: '#ffc0a3',
    desc: 'Descubre tu casa con el sombrero. Vodka, naranja, licor de frambuesa y polvo seleccionador.',
  },
  {
    id: 'mantequilla',
    nombre: 'Cerveza de mantequilla',
    precio: '5,00',
    color: '#ffc53d',
    brillo: '#ffe08a',
    imagen: 'jarra-cerveza',
    desc: 'Casera, sin cerveza ni mantequilla. Receta robada a un duende irlandés. Con whisky, vodka, ron o sin alcohol.',
  },
];
