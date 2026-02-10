const loadBtn = document.getElementById("loadBtn");
const usersDiv = document.getElementById("users");
const statusText = document.getElementById("status");

const url = "https://jsonplaceholder.typicode.com/users";

function getAndDisplayUsers() {
  loadBtn.disabled = true;
  statusText.textContent = "Kraunama..."; // fetch - Promise, grazinsiu arba negrazinsiu tau informacija is pateikto URL

  fetch(url) // jeigu info gauta, paversk ja i json formata, kadangi vertimas i json yra irgi Promise, turim panaudoti dar viena .then
    .then((response) => {
      return response.json();
    }) // 2 then() palaukia kol info bus pakeista i json formata // data - informacija is API, t.y tiesiog masyvas objektu [{}, {}, {}]
    .then((data) => {
      data.forEach((user) => {
        const div = document.createElement("div");
        div.className = "user";

        div.innerHTML = `
        <strong>${user.name}</strong>
        ${user.email}
        ${user.address.city}
        `;

        usersDiv.appendChild(div);
      });

      statusText.textContent = "Informacija gauta";
    })
    .catch((error) => {
      statusText.textContent =
        "Atsiprasome, taciau ivyko klaida. Meginkite dar kart.";
      console.log(error);
      loadBtn.disabled = true;
    });
}

loadBtn.addEventListener("click", getAndDisplayUsers);
