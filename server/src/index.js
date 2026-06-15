const express = require('express');
const dotenv = require('dotenv')
const urlRoutes = require('./routes/urls');
const cors = require('cors');
const {redirectUrl} = require('./controllers/urlController');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use("/api",urlRoutes);

app.get('/:code', redirectUrl);

app.use((req,res)=>{
    res.status(404).json({error: 'Route not found'});
});

app.use((err, req, res, next)=>{
    console.error(err.stack);
    res.status(500).json({error: 'Soemthing went wrong'});
});

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});