const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware для статических файлов
app.use(express.static('public'));

// Маршруты
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/game', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'game.html'));
});

app.get('/api/images/:category', (req, res) => {
    const category = req.params.category;
    // В реальном проекте здесь была бы база данных
    // Для демонстрации возвращаем mock данные
    const images = {
        animals: Array.from({length: 50}, (_, i) => `animals/animal${i + 1}.jpg`),
        insects: Array.from({length: 50}, (_, i) => `insects/insect${i + 1}.jpg`),
        fishes: Array.from({length: 50}, (_, i) => `fishes/fish${i + 1}.jpg`)
    };
    
    res.json(images[category] || []);
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});