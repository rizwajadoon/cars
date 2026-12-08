document.addEventListener('DOMContentLoaded', function() {
  const cars = [
    { name: 'Toyota Corolla', year: 2022, price: 25000, image: 'https://images.carprices.com/pricebooks_data/usa/colorized/2022/Toyota/View2/Corolla/L/1832_040.png' },
    { name: 'Honda Civic', year: 2023, price: 28000, image: 'https://cars.honda.ee/files/800/28709.jpg' },
    { name: 'Suzuki Swift', year: 2021, price: 18000, image: 'https://upload.wikimedia.org/wikipedia/commons/8/88/2021_Suzuki_Swift_GL_PLUS.jpg' }
  ];
  const list = document.getElementById('cars');
  cars.forEach(function(car) {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = car.image;
    img.alt = car.name;
    li.appendChild(img);
    const span = document.createElement('span');
    span.textContent = car.name + ' (' + car.year + ') - $' + car.price;
    li.appendChild(span);
    list.appendChild(li);
  });
  console.log(cars.length + ' cars loaded');
});
