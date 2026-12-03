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
        nameError.textContent = "Eläimen nimi ei voi olla tyhjä.";
        animalName.classList.add("invalid");
        isValid = false;
    }

    if (species === "") {
        speciesError.textContent = "Laji ei voi olla tyhjä.";
        animalSpecies.classList.add("invalid");
        isValid = false;
    }

    if (note === "") {
        noteError.textContent = "Hoitomuistio ei voi olla tyhjä.";
        careNote.classList.add("invalid");
        isValid = false;
    } else if (note.length > 150) {
        noteError.textContent = "Hoitomuistion pituus saa olla enintään 150 merkkiä.";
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

// Exercise 4 / Harjoitus 4
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    // TODO: Read ws05Animal. Handle null before using JSON.parse().
    // TODO: Lue ws05Animal. Tarkista null ennen JSON.parse()-muunnosta.
    // TODO: Display name, species and note with textContent.
    // TODO: Näytä nimi, laji ja muistio textContent-ominaisuudella.
}

loadButton.addEventListener("click", loadAnimal);
clearButton.addEventListener("click", function () {
    // TODO: Remove ws05Animal and update the displayed result.
    // TODO: Poista ws05Animal ja päivitä sivulla näkyvä tulos.
});

// TODO: Call loadAnimal() here to restore data when the page opens.
// TODO: Kutsu loadAnimal() tässä, jotta tiedot palautuvat sivun avautuessa.