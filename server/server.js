const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); //  Mongoose

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());


mongoose.connect('mongodb+srv://trupti_89:OJs1KNwbciS3IJyO@cluster0.tcxwyyw.mongodb.net/')
    .then(() => console.log("MongoDB database connected successfully"))
    .catch((err) => console.error("Database connection error", err));

const cardSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String
});
const Card = mongoose.model('Card', cardSchema);


app.get('/api/cards', async (req, res) => {
    try {
        const cards = await Card.find();
        res.json(cards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

//Create
app.post('/api/cards', async (req, res) => {
    const newCard = new Card({
        title: req.body.title,
        description: req.body.description,
        category: req.body.category
    });
    try {
        const savedCard = await newCard.save();
        res.status(201).json(savedCard);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//Upadate
app.put('/api/cards/:id', async (req, res) => {
    try {
        const updatedCard = await Card.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                description: req.body.description,
                category: req.body.category
            },
            { new: true }
        );
        res.json(updatedCard);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//Delete
app.delete('/api/cards/:id', async (req, res) => {
    try {
        await Card.findByIdAndDelete(req.params.id);
        res.json({ message: "The card has been deleted from the database" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
