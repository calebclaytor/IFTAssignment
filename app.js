const express = require('express');
const loggerMiddleware = require('./loggerMiddleware');

const app = express();
const PORT = 3000;

app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.send('Middleware is working!');
});

app.get('/test', (req, res) => {
    res.json({ message: 'Middleware logged this request!' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});