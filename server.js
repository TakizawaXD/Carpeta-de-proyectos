const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Mock API for booking
app.post('/api/book', (req, res) => {
    const { name, email, service } = req.body;
    console.log(`Nueva reserva recibida: ${name}, ${email}, ${service}`);
    res.json({ success: true, message: 'Reserva recibida correctamente' });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
