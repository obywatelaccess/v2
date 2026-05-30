var confirmElement = document.querySelector(".confirm");

var time = document.getElementById("time");

if (localStorage.getItem("update") == null) {
  localStorage.setItem("update", "24.12.2024");
}

var date = new Date();

var updateText = document.querySelector(".bottom_update_value");
updateText.innerHTML = localStorage.getItem("update");

var update = document.querySelector(".update");
update.addEventListener("click", () => {
  var newDate = date.toLocaleDateString("pl-PL", options);
  localStorage.setItem("update", newDate);
  updateText.innerHTML = newDate;

  scroll(0, 0);
});

setClock();
function setClock() {
  date = new Date();
  time.innerHTML =
    "Czas: " +
    date.toLocaleTimeString("pl-PL", optionsTime) +
    " " +
    date.toLocaleDateString("pl-PL", options);

  setTimeout(setClock, 1000);
}

/* =========================
   TOGGLE "DODATKOWE INFORMACJE"
   ========================= */

var unfold = document.querySelector(".info_holder");

function toggleAdditionalData() {
  unfold.classList.toggle("unfolded");
}

// ✅ CLICK ANYWHERE ON THE WHOLE BOX (FIX)
if (unfold) {
  unfold.addEventListener("click", toggleAdditionalData);
}

/* =========================
   URL PARAMS
   ========================= */

var params = new URLSearchParams(window.location.search);

/* =========================
   LOAD READY DATA
   ========================= */

function loadReadyData(result) {
  if (
    !result ||
    !result["name"] ||
    !result["surname"] ||
    !result["year"] ||
    !result["month"] ||
    !result["day"]
  ) {
    return;
  }

  Object.keys(result).forEach((key) => {
    result[key] = htmlEncode(result[key]);
  });

  const birthdayDate = new Date();
  birthdayDate.setFullYear(
    result["year"],
    result["month"] - 1,
    result["day"]
  );

  var sex = result["sex"];

  let day = birthdayDate.getDate();
  let month = birthdayDate.getMonth() + 1;
  let year = birthdayDate.getFullYear();

  var textSex = sex === "m" ? "Mężczyzna" : "Kobieta";

  var seriesAndNumber = localStorage.getItem("moby_field6");



  if (!seriesAndNumber) {
    seriesAndNumber = generateSeriesAndNumber();
    localStorage.setItem("moby_field6", seriesAndNumber);
  }

  function generateSeriesAndNumber() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUWXYZ";


    let first = "";
    for (let i = 0; i < 4; i++) {
      first += letters.charAt(Math.floor(Math.random() * letters.length));
    }

    let digits = "";
    for (let i = 0; i < 5; i++) {
      digits += Math.floor(Math.random() * 10);
    }

    return `${first} ${digits}`;
  }



  day = birthdayDate.getDate();
  month = birthdayDate.getMonth() + 1;

  day = day < 10 ? "0" + day : day;
  month = month < 10 ? "0" + month : month;

  setData("seriesAndNumber", seriesAndNumber);
  setData("name", result["name"].toUpperCase());
  setData("surname", result["surname"].toUpperCase());
  setData("nationality", result["nationality"].toUpperCase());

  setData("fathersName", "WOJCIECH");
  setData("mothersName", "AGATA");

  setData("birthday", day + "." + month + "." + birthdayDate.getFullYear());

  setData("familyName", result["familyName"]);
  setData("sex", textSex);
  setData("fathersFamilyName", result["fathersFamilyName"]);
  setData("mothersFamilyName", result["mothersFamilyName"]);
  setData("birthPlace", result["birthPlace"]);
  setData("countryOfBirth", result["countryOfBirth"]);

  setData(
    "adress",
    "ul. " +
      result["address1"] +
      "<br>" +
      result["address2"] +
      " " +
      result["city"]
  );

  var givenDate = new Date(birthdayDate);
  givenDate.setFullYear(givenDate.getFullYear() + 18);

  setData("givenDate", givenDate.toLocaleDateString("pl-PL", options));

  var expiryDate = new Date(givenDate);
  expiryDate.setFullYear(expiryDate.getFullYear() + 10);

  setData("expiryDate", expiryDate.toLocaleDateString("pl-PL", options));

  var later = sex === "m" ? "0295" : "0382";

  var pesel =
    year.toString().substring(2) +
    month +
    day +
    later +
    "7";

  setData("pesel", pesel);
}

/* =========================
   PESEL generation for card1436.html
   ========================= */

(function generatePeselForLocalCard() {
  document.addEventListener("DOMContentLoaded", () => {
    const peselEl = document.getElementById("pesel");
    if (!peselEl) return;

    // avoid overriding value if already provided
    if ((peselEl.textContent || "").trim()) return;

    const birth = localStorage.getItem("moby_field4"); // "DD.MM.YYYY"
    const sexLabel = localStorage.getItem("moby_field12"); // "Mężczyzna" / "Kobieta"

    if (!birth || !sexLabel) return;

    const [day, month, year] = birth.split(".").map(Number);
    if (!day || !month || !year) return;

    const yy = String(year % 100).padStart(2, "0");

    // month code rules
    let mmCode = month;
    if (year >= 2000 && year <= 2099) mmCode = month + 20;
    else if (year >= 2100 && year <= 2199) mmCode = month + 40;
    else if (year >= 2200 && year <= 2299) mmCode = month + 60;
    else if (year >= 1800 && year <= 1899) mmCode = month + 80;

    const mm = String(mmCode).padStart(2, "0");
    const dd = String(day).padStart(2, "0");

    // serial: 3 digits
    const serial = String(Math.floor(Math.random() * 1000)).padStart(3, "0");

    // sex digit: last digit of the 4-digit suffix (odd for male, even for female)
    const sexDigit = (() => {
      if (sexLabel === "Mężczyzna") {
        return [0, 2, 4].sort(() => Math.random() - 0.5)[0] * 1 + 1; // odd
      }
      return [0, 2, 4].sort(() => Math.random() - 0.5)[0] * 1; // even
    })();

    const first10 = `${yy}${mm}${dd}${serial}${sexDigit}`;

    const weights = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(first10[i], 10) * weights[i];
    }
    const control = (10 - (sum % 10)) % 10;

    const pesel = first10 + control;
    peselEl.textContent = pesel;
  });
})();


/* =========================
   LOAD DATA
   ========================= */

loadData();

async function loadData() {
  var db = await getDb();
  var data = await getData(db, "data");

  if (data) {
    loadReadyData(data);
  }

  let result = Object.fromEntries(params);

  result["data"] = "data";

  if (result !== data) {
    loadReadyData(result);
    saveData(db, result);
  }
}

/* =========================
   IMAGE
   ========================= */

loadImage();

async function loadImage() {
  var db = await getDb();
  var image = await getData(db, "image");

  if (image) {
    setImage(image.image);
  }

  fetch(params.get("image"), {
    method: "GET",
    headers: {
      Authorization: "Client-ID e4d98a899c8c946",
    },
  })
    .then((response) => response.blob())
    .then((result) => {
      var reader = new FileReader();

      reader.readAsDataURL(result);

      reader.onload = (event) => {
        var base = event.target.result;

        if (base !== image) {
          setImage(base);

          saveData(db, {
            data: "image",
            image: base,
          });
        }
      };
    });
}

function setImage(image) {
  try {
    var userImage = localStorage.getItem("moby_uploaded_image");

    if (userImage) return;

    document.querySelector(".id_own_image").style.backgroundImage =
      `url(${image})`;
  } catch (e) {
    console.warn("setImage failed", e);
  }
}

/* =========================
   HELPERS
   ========================= */

function setData(id, value) {
  var element = document.getElementById(id);
  if (element) element.innerHTML = value;
}

/* =========================
   INDEXEDDB
   ========================= */

function getDb() {
  return new Promise((resolve, reject) => {
    var request = window.indexedDB.open("cwelObywatel", 1);

    request.onerror = (e) => reject(e.target.error);

    request.onupgradeneeded = (event) => {
      var db = event.target.result;

      if (!db.objectStoreNames.contains("data")) {
        db.createObjectStore("data", { keyPath: "data" });
      }
    };

    request.onsuccess = (event) => resolve(event.target.result);
  });
}

function getData(db, name) {
  return new Promise((resolve, reject) => {
    var store = getStore(db);

    var request = store.get(name);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = (e) => reject(e.target.error);
  });
}

function getStore(db) {
  var transaction = db.transaction("data", "readwrite");
  return transaction.objectStore("data");
}

function saveData(db, data) {
  return new Promise((resolve, reject) => {
    var store = getStore(db);

    var request = store.put(data);

    request.onsuccess = () => resolve();
    request.onerror = (e) => reject(e.target.error);
  });
}