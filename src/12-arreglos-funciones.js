const sillon = { 
            producto: 'Sillon', 
            price: 10000 ,
            quantity: 2
}

const invoices = [
    {
    id: 1,
    name: 'Compras de oficina',

    client: {

        name: 'Oscar',
        lastname: 'Diaz',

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

},
{
    id: 2,
    name: 'Compras de escritorio',

    client: {

        name: 'Carincho',
        lastname: 'Diaz',

    },
    items:[
        {
            producto: 'Papelera', 
            price: 600 ,
            quantity: 2
        },
        {
            producto: 'Sillas', 
            price: 900 ,
             quantity: 1
        },
        {
            producto: 'mesas', 
            price: 56775 ,
             quantity: 1
        },
        sillon
    ],

},
{
    id: 3,
    name: 'Compras de mobiliario',

    client: {
        name: 'Kincho',
        lastname: 'Diaz',

    },
    items:[
        sillon,
        {
            producto: 'Cama', 
            price: 2000 ,
             quantity: 1
        }
    ],

}
];


const invoicesName = invoices.map( invoice => {
    return invoice.name;
});

console.log(invoices);
console.log(invoicesName);

const invoicesClient = invoices.map( invoice => {
    return invoice.client.name;
});

console.log(invoicesClient);

// const invoiceById = invoices.find( invoice => invoice.id === 2);
const invoiceById = invoices.find( invoice => invoice.name === 'Compras de mobiliario');
console.log(invoiceById);

const invoiceFiltered = invoices.filter( invoice => invoice.id > 1);
console.log(invoiceFiltered);

console.log('---Eliminar---');
// const invoiceDeleted = invoices.filter( invoice => invoice.id !== '2'); Asi no funciona porque compara diferente tipo de dato y valor
const invoiceDeleted = invoices.filter( invoice => invoice.id != 2);
console.log(invoiceDeleted);

const invoiceFiltered2= invoices.filter( invoice => invoice.items.includes(sillon //include es por referencia 
));
console.log(invoiceFiltered2);


const result = invoices.some( invoice => invoice.client.name === 'Oscar' );
console.log(result);