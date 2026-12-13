const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { label: 'Overweight', className: 'overweight' };
  return { label: 'Obese', className: 'obese' };
}

function renderPage(content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Result</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    ${content}
    <a href="/">Back to calculator</a>
  </main>
</body>
</html>`;
}

app.post('/calculate-bmi', (req, res) => {
  const body = req.body || {};
  const weight = Number(body.weight);
  const heightCm = Number(body.height);

  if (!isPositiveNumber(weight) || !isPositiveNumber(heightCm)) {
    return res.status(400).send(renderPage(
      '<p class="result error">Weight and height must be positive numbers.</p>'
    ));
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const category = getCategory(bmi);

  res.send(renderPage(`
    <h1>Your BMI: ${bmi.toFixed(1)}</h1>
    <p class="result ${category.className}">${category.label}</p>
  `));
});

function isPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
