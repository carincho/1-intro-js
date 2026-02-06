const average = 4.9;
const status2 = (average >= 5.5) ? 'Aprobado' : 'Rechazado';

console.log(`El estudiante está: ${status2}`);

let max = 0;

const a = 5;
const b = 8;
const c = 12;

max = (a > b) ? a : b;
max = max > c ? max : c;

console.log(`El número mayor es: ${max}`);