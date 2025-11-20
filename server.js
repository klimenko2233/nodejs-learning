const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/',(req, res) => {
    res.send(`
    <html>
      <head><title>Главная</title><meta charset="UTF-8"></head>
      <body>
        <h1>Главная страница</h1>
        <nav>
          <a href="/">Главная</a> | 
          <a href="/about">О нас</a> | 
          <a href="/api/users">Пользователи API</a>
        </nav>
      </body>
    </html>
    `);
});

app.get('/about', (req, res) => {
    res.send('<h1>О нас</h1><p>Информация о компании</p>');
});

app.get('/api/users', (req, res) => {
    res.json([
        {id: 1, name: 'John'},
        {id: 2, name: 'Jane'},
    ]);
});

app.use((req, res) => {
    res.status(404).send(`
    <html>
      <head><title>404 - Не найдено</title><meta charset="UTF-8"></head>
      <body>
        <h1>404 - Страница не найдена</h1>
        <p>Запрошенный URL ${req.url} не существует на этом сервере.</p>
        <a href="/">Вернуться на главную</a>
      </body>
    </html>
    `);
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('smth went wrong');
})

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});