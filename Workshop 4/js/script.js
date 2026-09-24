//Teht 1.
const taskHeading = document.querySelector("#taskOneHeading");
const changeHeadingButton = document.querySelector("#changeHeadingButton");
const changeStyleButton = document.querySelector("#changeStyleButton");
const changeTextButton = document.querySelector("#changeTextButton");
const animalText = document.querySelector("#animalText");

changeHeadingButton.addEventListener("click", function () {
  taskHeading.textContent = "Muokattu otsikko!";
});

changeStyleButton.addEventListener("click", function () {
  taskHeading.classList.toggle("highlight");
});

changeTextButton.addEventListener("click", function () {
  animalText.textContent = "Leijonat ovat savannin kuninkaita.";
});

//Teht 2.
const animalContent = document.querySelector("#animalContent");

const heading = document.createElement("h3");
heading.textContent = "Päivän eläin";
heading.classList.add("animal-heading");

const description = document.createElement("p");
description.textContent = "Kissat ovat suosittuja lemmikkejä ympäri maailman.";
const image = document.createElement("img");
image.src = "images/kissa.jpg";
image.alt = "Kissa";

animalContent.append(heading, description, image);

const hideAnimalButton = document.querySelector("#hideAnimalButton");
const showAnimalButton = document.querySelector("#showAnimalButton");

hideAnimalButton.addEventListener("click", function () {
  animalContent.style.display = "none";
});

showAnimalButton.addEventListener("click", function () {
  animalContent.style.display = "block";
});

//Teht 3.
const animalSelect = document.querySelector("#animalSelect");
const animalName = document.querySelector("#animalName");
const animalImage = document.querySelector("#animalImage");
const animalDescription = document.querySelector("#animalDescription");

const animals = {
  elephant: {
    name: "Elefantti",
    image: "images/elefantti.jpg",
    description: "Elefantit ovat maailman suurimpia maaeläimiä."
  },
  tiger: {
    name: "Tiikeri",
    image: "images/tiikeri.jpg",
    description: "Tiikerit ovat suurimpia kissaeläimiä."
  },
  penguin: {
    name: "Pingviini",
    image: "images/pingviini.jpg",
    description: "Pingviinit ovat lentokyvyttömiä merilintuja."
  },
  panda: {
    name: "Panda",
    image: "images/panda.jpg",
    description: "Pandat syövät pääasiassa bambua."
  }
};

animalSelect.addEventListener("change", function () {
  const selectedValue = animalSelect.value;
  const animal = animals[selectedValue];

  animalName.textContent = animal.name;
  animalImage.src = animal.image;
  animalImage.alt = animal.name;
  animalDescription.textContent = animal.description;
});

animalImage.addEventListener("mouseenter", function () {
  animalImage.classList.add("image-highlight");
});

animalImage.addEventListener("mouseleave", function () {
  animalImage.classList.remove("image-highlight");
});

//Teht 4.
const animalForm = document.querySelector("#animalForm");
const observationTableBody = document.querySelector("#observationTableBody");

animalForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Estä lomakkeen oletustoiminto

  const animal = document.querySelector("#observationAnimal").value;
  const location = document.querySelector("#observationLocation").value;
  const date = document.querySelector("#observationDate").value;

  if (animal === "" || location === "" || date === "") {
    alert("Täytä kaikki kentät!");
    return;
  }

  const newRow = document.createElement("tr");

  const animalCell = document.createElement("td");
  animalCell.textContent = animal;

  const locationCell = document.createElement("td");
  locationCell.textContent = location;

  const dateCell = document.createElement("td");
  dateCell.textContent = date;

  newRow.append(animalCell, locationCell, dateCell);

  observationTableBody.append(newRow);

  animalForm.reset();
});