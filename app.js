const express = require('express');
const app = express();
const math = require('./math');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const bodyParser = require('body-parser');
app.use(bodyParser.json());

const userRoutes = require('./routers/user-router');
// const adminRoutes = require('./routers/admin-router');


// http://localhost:8086/users/modify
app.use('/users', userRoutes);

// http://localhost:8086/admin
// app.use('/admin', adminRoutes);


app.get('/', (req, res) => {
  res.send('Express is working!');
});

app.get('/health', (req, res) => {

  res.json({ status: 'OK', message: 'Express server is healthy!' });
});

app.get("/addNumbers", (req, res) => {


  const num1 = req.query.num1;
  console.log("num1", num1);
  const num2 = req.query.num2;
  console.log("num1", num2);
  // const { num1, num2 } = req.query;
  let sum = math.add(parseInt(num1),parseInt(num2)) 
  res.send(sum);
  
});


app.listen(8086, () => {
  console.log('Server running on http://localhost:8086');
});