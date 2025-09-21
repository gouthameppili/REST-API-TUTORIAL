import {v4 as uuidv4} from 'uuid';

let users = [];

export const getUsers =  (req, res) => {
    console.log(users);
    res.send(users);
}

export const createUser = (req, res) => {
    // console.log('POST ROUTE REACHED');
    // const userId = uuidv4();
    // const userWithId = { ...user, id: uuidv4() }


    const user = req.body;

    users.push({...user, id: uuidv4()});

    res.send(`User with name ${user.firstName} added to the database`);
    // res.send('POST ROUTE REACHED');
    // res.send(req.body);
}

export const getUser = (req, res) => {
    const { id } = req.params;

    const foundUser = users.find((user) => user.id === id);
    res.send(foundUser);


    // res.send('The get Id route');
}

export const deleteUser = (req, res) => {
        const { id } = req.params;

        const newUsers = users.filter((user) => user.id !== id);
        res.send(newUsers);
}

export const updateUser = (req, res) => {
    const { id } = req.params;
    const { firstName, lastName, age} = req.body;
    const user = users.find((user) => user.id === id);

    if(firstName) user.firstName = firstName;
    if(lastName) user.lastName = lastName;
    if(age)  user.age = age;
    
    res.send('updated');
}