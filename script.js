// Promise - tai objektas, kuri zada: "as grazinsiu informacija kurios tu nori ateityje"
// resolve - kai informacija gris ir viskas ok
// reject - kai ivyko kazkokia klaida

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    // Jeigu viskas OK grazink sita informacija
    resolve("Duomenys gauti!");
  }, 3000);
});

// .then() vykdomas tik kai iskvieciamas resolve()
promise.then((result) => {
  console.log(result);
});

// 2 pvz resolve ARBA reject

const promise2 = new Promise((resolve, reject) => {
  const isSuccess = false;

  setTimeout(() => {
    if (isSuccess) {
      resolve("Viskas pavyko!");
    } else {
      reject("Niekas nepavyko :(");
    }
  }, 3000);
});

// .catch() - suveiks tik tada kai ivyksta reject

promise2
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Informacijos gavimo funkcija baigta");
  });

//   3pav. randomNumber
// function getRandomNumber(){
//     return new Promise((resolve,reject)=>{
//         const randomNumber =Math.random();
//         setTimeout(()=>{
//             if(randomNumber>0.5) {resolve(randomNumber);}else{reject("Deje skaicius yra per mazas");}},1000);
//     });
//     getRandomNumber().then((result)=>{console.log(`Deje skaicius yra didesnis negu 0.5 ${")})
// }
function getRandomNumber() {
  return new Promise((resolve, reject) => {
    const randomNumber = Math.random();

    setTimeout(() => {
      if (randomNumber > 0.5) {
        resolve(randomNumber.toFixed(1));
      } else {
        reject("Deja, skaicius yra per mazas");
      }
    }, 1000);
  });
}

getRandomNumber()
  .then((result) => {
    console.log(`Skaicius yra didesnis negu 0.5 ${result}`);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("atsitiktinio skaiciaus funkcija baigta");
  });
// .catch() - suveiks tik tada kai ivyksta reject
// .finally() - ivyks bet kokiu atveju ar tai catch ar then
// MES ISKVIECIAM PROMISE
// promise2
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("Informacijos gavimo fukcija baigta");
//   });

// 3 PVZ randomNumber

function getRandomNumber() {
  return new Promise((resolve, reject) => {
    const randomNumber = Math.random();

    setTimeout(() => {
      if (randomNumber > 0.5) {
        resolve(randomNumber.toFixed(1));
      } else {
        reject("Deja, skaicius yra per mazas");
      }
    }, 1000);
  });
}

getRandomNumber()
  .then((result) => {
    console.log(`Skaicius yra didesnis negu 0.5 ${result}`);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("atsitiktinio skaiciaus funkcija baigta");
  });
//   4 pavizdys nuoroda featch
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    // response.json()- yra irgi Promise
    const data = response.json();

    return data;
  })
  .then((data) => {
    console.log("JSON duomenys:", data);
  })
  .catch((error) => {
    console.log(`Ivyko klaida: ${error}`);
  })
  .finally(() => {
    console.log("fetch uzklausa baigta");
  });
