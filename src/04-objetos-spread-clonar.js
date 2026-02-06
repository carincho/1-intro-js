
const invoice = {
    id: 10,
    name: 'Compras de oficina',
    date: new Date(),
    client: {
        id: 1,
        name: 'Oscar',
        lastname: 'Diaz',
        age: 42,
    },
    items:[
        {
            producto: 'Monitor 20 pulgadas', 
            price: 500 ,
            quantity: 2
        },
        {
            producto: 'Television 50 pulgadas', 
            price: 700 ,
             quantity: 1
        },
        {
            producto: 'Iphone 16v pro', 
            price: 70000 ,
             quantity: 1
        },
    ],

    total: function() {
        let total = 0;
        this.items.forEach(item =>{
            total = total + item.price * item.quantity;
            
        });
        return total;
    },
    //greeting: ()=> {//funcion de flecha no puede usar this
      //  return `Hello, ${invoice.client.name} ${invoice.client.lastname}`;
    // }
    greeting: function() {
        return `Hello, ${this.client.name} ${this.client.lastname}`;
    }

};

// const invoice2 = invoice;
const invoice2 = { ...invoice};// Se clona el objeto pero se crea uno nuevo o una nueva instancia
const result = invoice === invoice2; //con === se compara tipo y valor

if (result) { 
    console.log('Result: ' + result);
} else {
    console.log('No son iguales');
}

invoice2.id = 20; //modificando el id de invoice2 tambien se modifica en invoice
console.log('Invoice ID: ' + invoice.id); //20
console.log('Invoice ID 2: ' + invoice2.id); //20
