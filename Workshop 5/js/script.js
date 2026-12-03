// Workshop 05: Eläinlomakkeet ja localStorage

const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

// Harjoitukset 1 ja 3
animalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Virheviestien ja luokkien nollaus
    nameError.textContent = "";
    speciesError.textContent = "";
    noteError.textContent = "";
    formResult.textContent = "";
    animalName.classList.remove("invalid");
    animalSpecies.classList.remove("invalid");
    careNote.classList.remove("invalid");

    // Lomakkeen kenttien arvot ja arvojen trimmaus
    const name = animalName.value.trim();
    const species = animalSpecies.value.trim();
    const note = careNote.value.trim();

    // Kenttien validointi, ei tyhjää ja max 150 merkkiä
    let isValid = true;

    if (name === "") {
        nameError.textContent = "Eläimen nimi ei saa olla tyhjä.";
        animalName.classList.add("invalid");
        isValid = false;
    }

    if (species === "") {
        speciesError.textContent = "Laji ei saa olla tyhjä.";
        animalSpecies.classList.add("invalid");
        isValid = false;
    }

    if (note === "") {
        noteError.textContent = "Muistio ei saa olla tyhjä.";
        careNote.classList.add("invalid");
        isValid = false;
    } else if (note.length > 150) {
        noteError.textContent = "Muistion pituus saa olla maksimissaan 150 merkkiä.";
        careNote.classList.add("invalid");
        isValid = false;
    }

    // Kaikki ok >>> näytä ja tallenna tiedot
    if (isValid) {
        formResult.textContent = "Lisätty: " + name + " (" + species + ") - " + note;
        console.log(name, species, note);

        const animal = {
            name: name,
            species: species,
            note: note
        };

        // Yksittäisen eläimen tallenus käyttäen Localstoragea ja Sessionstoragea
        localStorage.setItem("ws05Animal", JSON.stringify(animal));
        sessionStorage.setItem("ws05SessionAnimal", JSON.stringify(animal));

        // Bonus: Tallenus listaan, jos useampi eläin
        saveAnimalToList(animal);

        // Näkymän päivitys ja lomakkeen tyhjennys
        loadAnimal();
        animalForm.reset();
    }
});

// Harjoitus 2 Eläinkummimaksun laskuri
const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const price = Number(animalType.value);
    const years = Number(yearsInput.value);

    if (years < 1 || !Number.isInteger(years)) {
        cost.textContent = "Anna positiivinen kokonainen vuosiluku.";
        discountMessage.textContent = "";
        return;
    }

    let total = price * years;
    let message = "Ei alennusta.";

    if (years >= 5) {
        total = (total * 0.8) - 5;
        message = "Alennus: 20 % ja lisäksi 5 € (vähintään 5 vuotta).";
    } else if (years > 2) {
        total = total * 0.8;
        message = "Alennus: 20 % (yli 2 vuotta).";
    }

    cost.textContent = "Yhteensä: " + total.toFixed(2) + " €";
    discountMessage.textContent = message;
});

// Harjoitus 4 Eläimen lataaminen ja poistaminen
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    const saved = localStorage.getItem("ws05Animal");

    if (saved === null) {
        savedAnimal.textContent = "Ei tallennettua eläintä.";
    } else {
        const animal = JSON.parse(saved);
        savedAnimal.textContent = "Nimi: " + animal.name + ", Laji: " + animal.species + ", Hoitomuistio: " + animal.note;
    }

    renderAnimalList();
}

loadButton.addEventListener("click", loadAnimal);

clearButton.addEventListener("click", function () {
    localStorage.removeItem("ws05Animal");
    savedAnimal.textContent = "Tallennettu eläin poistettu.";
});

// Bonus: Usean eläimen tallentaminen ja listaaminen
function saveAnimalToList(newAnimal) {
    const savedList = localStorage.getItem("ws05AnimalList");
    let animals = [];

    if (savedList !== null) {
        animals = JSON.parse(savedList);
    }

    animals.push(newAnimal);
    localStorage.setItem("ws05AnimalList", JSON.stringify(animals));
}

function renderAnimalList() {
    const savedList = localStorage.getItem("ws05AnimalList");
    let animals = [];

    if (savedList !== null) {
        animals = JSON.parse(savedList);
    }

    // BONUSLISTA Harjoitus 4 loppuun
    let listContainer = document.getElementById("bonusAnimalList");
    if (listContainer === null) {
        listContainer = document.createElement("div");
        listContainer.id = "bonusAnimalList";
        savedAnimal.parentElement.appendChild(listContainer);
    }

    listContainer.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Tallennetut eläimet (Bonus)";
    listContainer.appendChild(heading);

    if (animals.length === 0) {
        const emptyText = document.createElement("p");
        emptyText.textContent = "Listalla ei ole vielä eläimiä.";
        listContainer.appendChild(emptyText);
        return;
    }

    const ul = document.createElement("ul");

    for (let i = 0; i < animals.length; i++) {
        const animal = animals[i];
        const li = document.createElement("li");
        li.textContent = animal.name + " (" + animal.species + ") - " + animal.note + " ";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Poista";
        deleteButton.classList.add("secondary");

        deleteButton.addEventListener("click", function () {
            animals.splice(i, 1);
            localStorage.setItem("ws05AnimalList", JSON.stringify(animals));
            renderAnimalList();
        });

        li.appendChild(deleteButton);
        ul.appendChild(li);
    }

    listContainer.appendChild(ul);
}

// Ladataan tallennetut eläimet sivun latautuessa
loadAnimal();