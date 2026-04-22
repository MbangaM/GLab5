//Question1
const makes = ["Audi", "BMW", "Benz", "Ford", "VW", "Toyota"];

const cars = [
  {
    name: "RS4",
    type: "Sedan",
    make: "Audi",
    img: "images_GLab5/Audi_RS4.jpg",
  },
  { name: "M5", type: "Sedan", make: "BMW", img: "images_GLab5/BMW_M5.jpg" },
  {
    name: "SL500",
    type: "Sedan",
    make: "Benz",
    img: "images_GLab5/Benz_SL500.jpg",
  },
  {
    name: "Mustang",
    type: "Coupe",
    make: "Ford",
    img: "images_GLab5/Ford_Mustang.jpg",
  },
  {
    name: "Beetle",
    type: "Hatchback",
    make: "VW",
    img: "images_GLab5/VW_Beetle.jpg",
  },
  {
    name: "Land Cruiser",
    type: "SUV",
    make: "Toyota",
    img: "images_GLab5/Toyota_LC.jpg",
  },
];

let currentCar = null;
let correct = 0;
let total = 0;

window.onload = function () {
  populateDropdown();
  loadRandomCar();

  document.getElementById("guess-btn").classList.remove("disabled");
  document.getElementById("guess-btn").onclick = makeGuess;
};

function populateDropdown() {
  const dropdown = document.getElementById("make-list");

  makes.forEach((make, index) => {
    let option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    dropdown.appendChild(option);
  });
}

function loadRandomCar() {
  currentCar = cars[Math.floor(Math.random() * cars.length)];
  document.getElementById("car-name").textContent = currentCar.name;
  document.getElementById("car-type").textContent = currentCar.type;

  let img = document.getElementById("car-img");
  img.src = currentCar.img;
  img.classList.remove("hidden");
}

function makeGuess() {
  const btn = document.getElementById("guess-btn");
  btn.classList.add("disabled");

  const selectedMake = document.getElementById("make-list").value;

  if (selectedMake === currentCar.make) {
    correct++;
    document.getElementById("correct").textContent = correct;
  }
   total++;
    document.getElementById("total").textContent = total

    loadRandomCar();

    btn.classList.remove("disabled");
}
