require('dotenv').config();
const express = require ('express');
const mongoose = require ('mongoose');
const cors = require ('cors');

const app = express();
app.use(cors()); //allows the angular app to use API to communicate
app.use(express.json());

//collecting to mongodb using the MONGODB_URI

mongoose.connect(process.env.MONGODB_URI);

const Pokemon = mongoose.model
('Pokemon', new mongoose.Schema(
{
    name: String,
    type: String,
    level: Number,
    nature: String
}));

//API Endpoints for the app
app.post('/api/pokemon', async (req,res) => {
    const pokemon = new Pokemon(req.body);
    await pokemon.save();
    res.status(201).send(pokemon);
    console.log("Added new pokemon: ", pokemon)
});

app.get('/api/pokemon', async(req, res)=>{
    const list = await Pokemon.find();
    res.send(list);
    console.log("Fetched all pokemon");
});

app.listen(3000, () => console.log ('API is running on port 3000'));