const jokeBtn = document.getElementById("jokeBtn");
const jokeDiv = document.getElementById("joke");
const statusText = document.getElementById("status");
const categorySelect = document.getElementById("categorySelect");

const prefix = "https://api.chucknorris.io/jokes";
const url = `${prefix}/random`;
const categoryUrl = `${prefix}/categories`;

function gautiKategorijas() {
  fetch(categoryUrl)
    .then((response) => {
      return response.json();
    })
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

function gautiJuokeli() {
  if (!categorySelect.value) {
    alert("Pasirinkite kategorija");
    return;
  }

  jokeBtn.disabled = true;
  statusText.textContent = "Kraunama...";
  statusText.className = "loading";

  fetch(`${url}?category=${categorySelect.value}`)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      jokeDiv.textContent = data.value;
      statusText.textContent = "";
      statusText.className = "";
    })
    .catch((error) => {
      jokeDiv.textContent = "Nepavyko gauti juokelio 😢";
      statusText.textContent = "Įvyko klaida";
      statusText.className = "error";
      console.log(error);
    })
    .finally(() => {
      jokeBtn.disabled = false;
    });
}

jokeBtn.addEventListener("click", gautiJuokeli);
