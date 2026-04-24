const express = require('express');
const rotas = require('./routes/filmeroutes.js'); 

const app = express();

app.use(express.json());


app.use(rotas);

app.listen(3000, () => {
    console.log("servidor aberto http://localhost:3000/movies")
});