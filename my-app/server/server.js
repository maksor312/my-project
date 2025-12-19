const express = require('express');
const cors = require('cors');
const internRoutes = require('./intern');
const userRoutes = require('./user');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/interns', internRoutes);
app.use('/api', userRoutes);

if(require.main === module) {
const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server works on Port ${PORT}`);
});
}

module.exports = app;