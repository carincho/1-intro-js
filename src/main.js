
//fetch regresa una promesa



//  httpClient
//     .then(response =>  response.json())
//     .then(data => console.log('Data:', data));

//async y await deben usarse dentro de una función
// esta funcion devuelve una promesa
const findAllUsers =async() => {

    const response = await fetch('https://jsonplaceholder.typicode.com/users');// ya devuelve la respuesta no promesa
    const users =  await response.json();//devuelve lo que emite en el resolve de la promesa
    const ul = document.createElement('ul');

    users.forEach(user => {
        const li = document.createElement('li');
        li.innerText = user.name;
        ul.appendChild(li);
       
        console.log('User:', user.name);

    });
     document.getElementById('root').append(ul);

}


// como la funcion devuelve una promesa, para obtener el resultado se marca como await
    findAllUsers();
    // console.log('User:', users);
    console.log('Hola que tal');