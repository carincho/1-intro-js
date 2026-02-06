const fruits  = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple'];

fruits.push('melon', 'Sandia');

// tambien se puede usuar concat pero crea una nueva instancia
// const moreFruits = fruits.concat(['Kiwi', 'Fresa']);
// console.log('More fruits: ' + moreFruits);

const products = ['Mesa', 'Silla', 'Pantalla','Refrigerador', 'Cama', 'Radio'];

const market = [...fruits, ...products, 'uvas', 'Aguadate', 'Cereza'];
const market2 = market.concat(fruits).concat('Tomate', 'Jicama', 'Kiwi');

console.log('Fruits: ' + fruits);
console.log('market 2: ' + market2);
console.log('Products: ' + products);
console.log('Market: ' + market);

