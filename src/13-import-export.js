import invoices, {invoiceByName, sillon} from './data/invoices' //los import por default pueden tener cualquier nombre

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
// const invoiceById = invoices.find( invoice => invoice.name === 'Compras de mobiliario');
console.log('---Buscar por iName---');
console.log(invoiceByName('Compras de oficina'));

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