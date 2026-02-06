const users = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank'];

// const [Alice, Bob, Charlie, , , Frank] = users;// tiene que sacarlos en orden por eso los espacios vacios
const [Alice, Bob, Charlie, ...rest] = users;// Se obtienen todos con el operador rest

console.log(Alice, Bob, Charlie, rest); // Output: Alice Bob Charlie [ 'Diana', 'Eve', 'Frank' ] que da como un arreglo rest
console.log(Alice, Bob, Charlie, ...rest);//Asi los muestra separados // Output: Alice Bob Charlie Diana Eve Frank
