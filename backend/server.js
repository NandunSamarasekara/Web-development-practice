require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);

const PORT = process.env.PORT;
const MONGODB_URI = process.env.MONGODB_URI;

app.get('/', (req, res) => {
    res.send('Wada bn. Backend eka wada');
});

app.listen(PORT, ()=> {
    console.log('Elakiri hutto, backend eka wada');
});

mongoose.connect(MONGODB_URI)
    .then(() => console.log('Elakiri. MongoDB ekath connect una'))
    .catch((err) => ('Wada na bn.mokakharu aulak', err));
