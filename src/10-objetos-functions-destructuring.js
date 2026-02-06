const user = {
    username: 'Carincho',
    email: 'carincho@mail.com',
    age: 25,
    ranking: 'Gold',
};


// const detail = (user) => {

//     const {username, email} = user;
// console.log(`El Correo del usuario  ${username} es ${email}`);

// }

const detail = ({username, email}) => {

    const {username, email} = user;
console.log(`El Correo del usuario  ${username} es ${email}`);

}


detail(user);


