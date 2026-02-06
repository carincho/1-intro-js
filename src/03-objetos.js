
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

invoice.client.name = 'kincho carincho';
// invoice.total = 2000;
console.log('Invoice', invoice);

const greeting = invoice.greeting();
console.log(greeting);
console.log('Total:', invoice.total());