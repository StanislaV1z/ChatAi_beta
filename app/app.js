var express = require('express');
const index = require('./routes/index');
const persona = require('./routes/persona');

var app = express();

app.get('/', function (req, res) {
  res.send('Hello World!');
});

app.use('/',index);
app.use('/persona',persona);


app.listen(3000, function () {
  console.log('Example app listening on port 3000!');
});