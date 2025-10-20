const express = require('express');
const router = express.Router();
const path = require('path');

//Analiza la ruta y el protocolo y reacciona en consecuencia
router.get('/',function(req,res){
  res.sendFile(path.resolve('views/index.html'));
});

module.exports = router;