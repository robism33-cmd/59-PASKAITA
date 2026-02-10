const generatorBtn = document.getElementById("generatorBtn");
const displayJoke = document.getElementById("displayJoke");
const categorySelect = document.getElementById("categorySelect");

const prefix = "https://api.chucknorris.io/jokes";
const url = `${prefix}/random`;
const categoryUrl = `${prefix}/categories`;

function gautiKategorijas() {
  fetch(categoryUrl)
    .then((response) => response.json())
    .then((categories) => {
      categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
      });
    })
    .catch((error) => {
      console.log(error);
    });
}

gautiKategorijas();

function getRandomJoke() {
  generatorBtn.disabled = true;
  displayJoke.textContent = "Kraunama...";

  // ✅ jei pasirinkta kategorija – pridedam ?category=
  const selectedCategory = categorySelect.value;
  const finalUrl = selectedCategory
    ? `${url}?category=${selectedCategory}`
    : url;

  fetch(finalUrl)
    .then((response) => response.json())
    .then((data) => {
      displayJoke.textContent = data.value;
    })
    .catch((error) => {
      displayJoke.textContent =
        "Atsiprašome, įvyko klaida. Mėginkite dar sykį.";
      console.error(error);
    })
    .finally(() => {
      generatorBtn.disabled = false;
    });
}

generatorBtn.addEventListener("click", getRandomJoke);
