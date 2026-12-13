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

module.exports = renderPage;
