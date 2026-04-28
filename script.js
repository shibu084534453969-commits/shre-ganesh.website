"script.js\r\n"
fetch('data.json')
  .then(response => response.json())
  .then(data => {

    // Show month
    document.getElementById('date+month').innerText = data.month;

    // Get list element
    const list = document.getElementById('number');

    // Loop through numberrs
    data.number.forEach(number => {
      const li = document.createElement('li');
      li.textContent = number;
      list.appendChild(li);
    });

  });