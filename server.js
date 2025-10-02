const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let pastes = [];

app.get('/', (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>Pastebin App</h1>
        <form method="POST" action="/paste">
          <textarea name="content" rows="10" cols="50"></textarea><br>
          <button type="submit">Save Paste</button>
        </form>
        <h2>Saved Pastes:</h2>
        <ul>
          ${pastes.map((p, i) => `<li>${i + 1}: ${p}</li>`).join('')}
        </ul>
      </body>
    </html>
  `);
});

app.post('/paste', (req, res) => {
  pastes.push(req.body.content);
  res.redirect('/');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Pastebin app listening on port ${port}`);
});