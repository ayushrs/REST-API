const express  = require('express');
const app = express();
const PORT = 8000;
const users = require('./users.json')


//Routes
app.get('/users', (req, res) => {
    const html = 
    `
    <ul>
        ${users.map(user => `<li> ${user.first_name} </li>`).join('')}
    </ul>
    `
    res.send(html)
})

app.get('/api/users', (req, res) => {
   res.json(users);
})

app.get('/api/users/:name', (req, res) => {
    const name = req.params.name;
    const userr = users.find((userr) => userr.first_name === name)
    return res.json(userr);
})

app.listen(PORT, () => console.log(`started at PORT: ${PORT}`));
