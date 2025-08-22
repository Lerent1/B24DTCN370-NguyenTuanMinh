const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

const savedDir = path.join(__dirname, 'saved');
if (!fs.existsSync(savedDir)) {
  fs.mkdirSync(savedDir);
}

app.use(bodyParser.json());
app.use(express.static('public'));

app.post('/save', (req, res) => {
  const { content, filename } = req.body;

  if (!content || !filename) {
    return res.json({ ok: false, message: "No content or filename" });
  }

  const filePath = path.join(savedDir, filename);

  fs.writeFile(filePath, content, 'utf8', (err) => {
    if (err) {
      console.error(err);
      return res.json({ ok: false, message: "Loi ghi file" });
    }

    res.json({
      ok: true,
      downloadUrl: `/saved/${filename}`
    });
  });
});

app.use('/saved', express.static(savedDir));
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});