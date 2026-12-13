const express = require('express');
const path = require('path');
const { calculateBmi, getCategory, isPositiveNumber } = require('../utils/bmi');
const renderPage = require('../views/render');

const router = express.Router();

router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});

router.post('/calculate-bmi', (req, res) => {
  const body = req.body || {};
  const weight = Number(body.weight);
  const height = Number(body.height);

  if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
    return res.status(400).send(renderPage(
      '<p class="result error">Weight and height must be positive numbers.</p>'
    ));
  }

  const bmi = calculateBmi(weight, height);
  const category = getCategory(bmi);

  res.send(renderPage(`
    <h1>Your BMI: ${bmi.toFixed(1)}</h1>
    <p class="result ${category.className}">${category.label}</p>
  `));
});

module.exports = router;
