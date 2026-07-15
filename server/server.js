const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let cards = [
    {
        id: 1,
        title: 'React Basics',
        description: 'Learn components and props',
        category: 'Frontend'
    },
    {
        id: 2,
        title: 'Express API',
        description: 'Build CRUD endpoints',
        category: 'Backend'
    }
];

let nextId = 3;

app.get('/', (req, res) => {
    res.json({ message: 'API is running' });
});

app.get('/api/cards', (req, res) => {
    res.json(cards);
});

app.post('/api/cards', (req, res) => {
    const { title, description, category } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }

    const newCard = {
        id: nextId++,
        title,
        description,
        category: category || 'General'
    };

    cards.push(newCard);
    res.status(201).json(newCard);
});

app.put('/api/cards/:id', (req, res) => {
    const id = Number(req.params.id);
    const card = cards.find((item) => item.id === id);

    if (!card) {
        return res.status(404).json({ message: 'Card not found' });
    }

    const { title, description, category } = req.body;
    if (title !== undefined) card.title = title;
    if (description !== undefined) card.description = description;
    if (category !== undefined) card.category = category;

    res.json(card);
});

app.delete('/api/cards/:id', (req, res) => {
    const id = Number(req.params.id);
    const initialLength = cards.length;
    cards = cards.filter((item) => item.id !== id);

    if (cards.length === initialLength) {
        return res.status(404).json({ message: 'Card not found' });
    }

    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
