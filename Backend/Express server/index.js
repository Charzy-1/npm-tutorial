import express from "express";
const app = express();

const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello and welcome to get request');
});

app.get('/about', (req, res) => {
  res.send('Welcome to about page');
});

app.get('/contact', (req, res) => {
  res.send('Contact me of more info');
});

app.listen(port, () => {
  console.log(`server runing on port ${3000}`);
})