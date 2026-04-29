const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Load Data Helpers
const loadData = (filename) => {
    const filePath = path.join(__dirname, 'data', filename);
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

// Routes
app.get('/api/questions', (req, res) => {
    try {
        const questions = loadData('questions.json');
        const { subject, difficulty } = req.query;
        let filtered = questions;
        if (subject) filtered = filtered.filter(q => q.subject === subject);
        if (difficulty) filtered = filtered.filter(q => q.difficulty === difficulty);
        res.json(filtered);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load questions' });
    }
});

app.get('/api/quotes', (req, res) => {
    try {
        const quotes = loadData('quotes.json');
        res.json(quotes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load quotes' });
    }
});

app.get('/api/achievements', (req, res) => {
    try {
        const achievements = loadData('achievements.json');
        res.json(achievements);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load achievements' });
    }
});

// Mock Auth
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (email === 'student@learn.com' && password === 'learn123') {
        res.json({ success: true, user: { name: 'Demo Student', email } });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
