const products  = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple'];

products.push('melon', 'Sandia');

console.log(products);

// products.forEach(function(elemento){

//     console.log(elemento);
// }
products.forEach(elemento => console.log(elemento));
//products.forEach(console.log);//Tambien funciona asi, pero no es recomendable usarlo asi.

for(const producto of products){
    console.log(producto);
}



