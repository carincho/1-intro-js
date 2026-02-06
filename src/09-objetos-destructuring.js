const user = {
    username: 'Carincho',
    email: 'carincho@mail.com',
    age: 25,
    ranking: 'Gold',
};


const {username, ranking, age} = user;//desestructuracion de objetos para poder utilizarlas como variables independientes

console.log(`${username} tiene ${age}  de edad.`);
console.log('Ranking: ' + ranking);

