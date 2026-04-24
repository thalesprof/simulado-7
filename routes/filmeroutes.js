const express = require('express');
const routes = express.Router();
const controller = require('../controllers/filmecontrollers.js'); 

routes.post('/movies', controller.adicionar);
routes.get('/movies', controller.mostrar);
routes.put('/movies/:id', controller.atualizar);
routes.delete('/movies/:id', controller.apagar);

module.exports = routes; 