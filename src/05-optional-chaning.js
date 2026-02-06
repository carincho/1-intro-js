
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
    greeting: function() {
        return `Hello, ${this.client.name} ${this.client.lastname}`;
    }

};

console.log(invoice.company?.name);// se usa el operador ? para evitar errores en caso de que la propiedad no exista
console.log(invoice.client?.name);

if (invoice.company?.name) {
    console.log('Perfect');
} else {
    console.log('La propiedad empresa no existe');
}

