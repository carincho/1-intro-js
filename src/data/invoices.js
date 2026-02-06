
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


const invoiceByName  = (name) => {

return invoices.find( invoice => invoice.name ===   name);

}

const invoiceById  = (id) => {
    return invoices.find( invoice => invoice.id === id);

}
//Then recibe la notificacion del resolve que se ejecuto
//then se ejecuta cuando la promesa se resuelve se tiene que llamar resolve
const findInvoiceById = (id) => {
    const promise = new Promise( (resolve, reject) => {

    setTimeout( () => {

        const result = invoiceById(id);
        // console.log(result);
        // console.log('Realizando tarea con demora...')

        if(result) {
              resolve(result);
        } else {

            reject('No se encontro la factura por Id');
        }
      
    }, 2500);

    
}); 
    return promise;
}

//De esta forma ya puse puede exportar por default invoices

export {
    sillon,
    invoices as default,
    invoiceByName,
    invoiceById, 
    findInvoiceById
}