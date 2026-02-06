

// const sayHello =  (name = 'Oscar', age = 0) =>{

//     const greeting = `Hello World function! ${name} edad: ${age}`;
//     // console.log('Hello, World, function');

//     return greeting;// siemmpre va al final de la funcion
// }

const sayHello =  (name = 'Oscar', age = 0) => `Hello World function! ${name} edad: ${age}`; //esto cuando esta en una sola linea
const add =  (a = 0, b = 0) => a + b; 


console.log(sayHello('Carincho', 42));
console.log(add(10, 42));

