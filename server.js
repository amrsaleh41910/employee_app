const express = require('express');
const multer = require('multer');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// إعدادات رفع الملفات
const storage = multer.diskStorage({
  destination: function(req, file, cb){
    cb(null, 'uploads/');
  },
  filename: function(req, file, cb){
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// إعداد قاعدة البيانات
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// واجهة رفع ملف
app.post('/upload', upload.single('file'), async (req, res) => {
  const file = req.file;
  if(!file) return res.status(400).send('No file uploaded');

  await pool.query('INSERT INTO files(filename) VALUES($1)', [file.filename]);
  res.send('File uploaded!');
});

// بدء السيرفر
app.listen(port, () => console.log(`Server running on port ${port}`));
