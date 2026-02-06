// Se ejecuta una tarea asincronica con promesas

import {findInvoiceById} from './data/invoices';


findInvoiceById(1).then( console.log)
.catch( console.error);// tambbien se puede usar warn);



