let gameIsOn = true;

let sana = [];
let pituus = 0;
let oikea = new Array("?");       //tarkistusta varten. Oikeaan tulee aikaa myöten koko sana, kun kaikki arvattu

const params = new URLSearchParams(window.location.search);
let players = params.get("players");      //parametrit
console.log(players);



function fromFile() {
  const sanalista = [];
  fetch('Sanat.txt')
    .then(response => response.text())
    .then(text => {
      const lines = text.split('\n');
      lines.forEach(line => sanalista.push(line.slice(0, -1)));
      console.log("sanalista ", sanalista);
      let x = Math.floor(Math.random() * 100);
      console.log("x: " + x);

      let sanaStringissa = "";
      sanaStringissa += sanalista[x].toUpperCase();
      console.log("sanaStringissa " + sanaStringissa);
      for (let i in sanaStringissa) {
        sana.push(sanaStringissa[i]);       //oikean sanan määrittely
      }
      console.log("sana ", sana);
      pituus = sana.length; //sanan pituuden laskeminen silmukkaa varten

      for (let i = 0; i < pituus - 1; i++) {
        oikea.push("?");
      }

      let table = document.querySelector('#piilotettuSana');
      let tr = document.createElement('tr');
      for (let i = 0; i < pituus; i++) {
        let td = document.createElement('td');
        td.innerHTML = oikea[i];
        tr.appendChild(td);
        td.setAttribute("id", i);
      }

      table.appendChild(tr);
    });
}


function revealTheForm() {
  var form = document.getElementById("josKaksiPelaaja");
  form.style.display = "block";
}

function gettingWord() {
  var sanaStringissa = document.getElementById("valitsetuSana").value;
  sanaStringissa = sanaStringissa.toUpperCase();
  console.log("sanastringissa", sanaStringissa);
  localStorage.setItem("valittuSana", sanaStringissa);
  window.location.href = "Hirsipuu.html?players=2";
}

function fromInput() {

  for (let i = 0; i < pituus - 1; i++) {
    oikea.push("?");
  }
  let table = document.querySelector('#piilotettuSana');
  let tr = document.createElement('tr');
  for (let i = 0; i < pituus; i++) {
    let td = document.createElement('td');
    td.innerHTML = oikea[i];
    td.setAttribute("id", i);
    tr.appendChild(td);
  }
  table.appendChild(tr);
}

let virheet = 0;   //yrityksien määrä

//piilotetaan valittu kirjain ja kutsutaan tarkistamisfuntiota
function valinta(i) {
  if (gameIsOn == true) {
    document.getElementById(i).style.display = "none";
    tarkista(i);
  }
}

//jos löytyy valittu kirjain alkuperäisestä sanasta, sijoitetaan se oikea-muuttujataulukkoon
function tarkista(kirjain) {
  if (!(sana.includes(kirjain))) {
    alert("Siellä ei ole tälläistä kirjainta!");
    virheet += 1;
    document.getElementById("peruskuva").src = `hirsipuu${virheet}.png`;
    if (virheet == 5) {
      gameIsOn = false;
      if (players == 1) {
        setTimeout(() => {
        alert("peli on loppu!")
        window.location.reload();
      }, 400)
      } 
      if (players == 2) {
        setTimeout(() => {
        alert("peli on loppu!")
        window.location.href = 'Aloitus.html';
      }, 400)
      }
    }
    return;
  }
  let kirjaimenID = 0;
  for (i = 0; i < pituus; i++) {
    if (sana[i] == kirjain) {
      oikea[i] = kirjain;
      console.log("oikea ", oikea);
      kirjaimenID = i;
      document.getElementById(i).innerHTML = kirjain;
    }
  }
  setTimeout(() => {
    if (!(oikea.includes("?"))) {
      alert("Sinä voitit!");
      setTimeout(() => {
        window.location.href = 'Aloitus.html';
      }, 400)
    }
  }, 200)
  //näytetään tilanne arvausten mukaan

}


if (players == 2) {
    const sanaStringissa = localStorage.getItem("valittuSana");
    if (sanaStringissa) {
        sana = sanaStringissa.split("");   //oikean sanan määrittely
        pituus = sana.length;              //sanan pituuden laskeminen silmukkaa varten
        localStorage.removeItem("valittuSana");

        document.getElementById("startAgain").style.display = "none";
        fromInput();
    } else {
        console.error("No word found in localStorage");
    }
} else {
    fromFile();
}
