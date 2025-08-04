const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Storage for uploads
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

app.use(express.static('public'));
app.use('/uploads', express.static(uploadDir));
app.use(express.urlencoded({ extended: true }));

// Serve index
app.get('/', (req, res) => {
  const files = fs.readdirSync(uploadDir);
  res.sendFile(path.join(__dirname, 'views/index.html'));
});

// API to list files
app.get('/files', (req, res) => {
  const files = fs.readdirSync(uploadDir);
  res.json(files);
});

// Upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
  res.redirect('/');
});

// Delete endpoint
app.post('/delete', (req, res) => {
  const filename = req.body.filename;
  const filepath = path.join(uploadDir, filename);

  if (fs.existsSync(filepath)) {
    fs.unlinkSync(filepath);
  }
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});