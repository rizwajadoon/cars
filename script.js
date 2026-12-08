document.addEventListener('DOMContentLoaded', function() {
  const cars = [
    { name: 'Toyota Corolla', year: 2022, price: 25000 },
    { name: 'Honda Civic', year: 2023, price: 28000 },
    { name: 'Suzuki Swift', year: 2021, price: 18000 }
  ];
  const list = document.getElementById('cars');
  cars.forEach(function(car) {
    const li = document.createElement('li');
    li.textContent = car.name + ' (' + car.year + ') - $' + car.price;
    list.appendChild(li);
  });
  console.log(cars.length + ' cars loaded');
});
