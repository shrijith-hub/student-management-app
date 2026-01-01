const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const studentRoutes = require('./routes/studentroutes');
app.use('/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Student Management API is running');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
