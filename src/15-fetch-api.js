
//fetch regresa una promesa
const httpClient = fetch('https://jsonplaceholder.typicode.com/users');

// httpClient.then(response => {
//     // console.log('Response:', response);
//     response.json().then( // json regresa otra promesa
//         data => {
//         console.log('Data:', data);

//     });

// });

//Esto es asincrono
 httpClient
    .then(response =>  response.json())
    .then(data => console.log('Data:', data));

//Esto es sincrono
    console.log('Después del fetch');