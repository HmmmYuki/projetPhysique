const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello!');
});

app.post('/register', (req, res) => {

  let Donnees = req.body;
  console.log(Donnees);
  
});

app.listen(2000, () => {
  console.log('Server is running on port 2000');
});