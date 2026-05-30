let activities = JSON.parse(localStorage.getItem("activities")) || [];
let editId = null;

if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

let rateCards = JSON.parse(localStorage.getItem("rateCards")) || [];

const rateForm = document.getElementById("rateForm");
const rateTable = document.getElementById("rateTable");

rateForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const origin = document.getElementById("origin").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const minWeight = Number(document.getElementById("minWeight").value);
  const maxWeight = Number(document.getElementById("maxWeight").value);
  const category = document.getElementById("category").value;
  const serviceType = document.getElementById("serviceType").value;
  const rate = Number(document.getElementById("rate").value);

  if (minWeight >= maxWeight) {
    alert("Max weight should be greater than Min weight");
    return;
  }

  const rateCard = {
    id: Date.now(),
    origin: origin,
    destination: destination,
    minWeight: minWeight,
    maxWeight: maxWeight,
    category: category,
    serviceType: serviceType,
    rate: rate
  };

  rateCards.push(rateCard);
  saveData();
  displayRateCards();
  rateForm.reset();

  

  alert("Rate card added successfully");
});

function saveData() {
  localStorage.setItem("rateCards", JSON.stringify(rateCards));
}

function displayRateCards() {
  rateTable.innerHTML = "";

  if (rateCards.length === 0) {
    rateTable.innerHTML = `
      <tr>
        <td colspan="7">No rate cards added yet</td>
      </tr>
    `;
    return;
  }

  rateCards.forEach(function(card) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${card.origin}</td>
      <td>${card.destination}</td>
      <td>${card.minWeight} - ${card.maxWeight} KG</td>
      <td>${card.category}</td>
      <td>${card.serviceType}</td>
      <td>₹${card.rate}</td>
      <td>
        <button class="edit-btn" onclick="editRateCard(${card.id})">Edit</button>
      </td>
    `;

    rateTable.appendChild(row);
  });
}

function deleteRateCard(id) {
    const deletedCard = rateCards.find(function(card) {
  return card.id === id;
});

addActivity("Deleted route " + deletedCard.origin + " to " + deletedCard.destination);
  rateCards = rateCards.filter(function(card) {
    return card.id !== id;
  });

  saveData();
  displayRateCards();

}

function generateQuotation() {
  const origin = document.getElementById("quoteOrigin").value.trim().toLowerCase();
  const destination = document.getElementById("quoteDestination").value.trim().toLowerCase();
  const weight = Number(document.getElementById("quoteWeight").value);
  const category = document.getElementById("quoteCategory").value;
  const service = document.getElementById("quoteService").value;
  const quoteResult = document.getElementById("quoteResult");

  if (origin === "" || destination === "" || weight <= 0 || category === "" || service === "") {
    quoteResult.className = "error";
    quoteResult.innerHTML = "Please fill all quotation fields correctly";
    return;
  }

  const matchedCard = rateCards.find(function(card) {
    return card.origin.toLowerCase() === origin &&
           card.destination.toLowerCase() === destination &&
           weight >= card.minWeight &&
           weight <= card.maxWeight &&
           card.category === category &&
           card.serviceType === service;
  });

  if (matchedCard) {
    const totalAmount = weight * matchedCard.rate;

    quoteResult.className = "success";
    quoteResult.innerHTML = `
      Quotation Generated Successfully <br><br>
      Route: ${matchedCard.origin} to ${matchedCard.destination} <br>
      Weight: ${weight} KG <br>
      Category: ${matchedCard.category} <br>
      Service: ${matchedCard.serviceType} <br>
      Rate Per KG: ₹${matchedCard.rate} <br>
      Total Amount: ₹${totalAmount}
    `;
  } else {
    quoteResult.className = "error";
    quoteResult.innerHTML = "No matching rate card found";
  }
  addActivity("Generated quotation ₹" + totalAmount);
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}

function addActivity(message) {
  const now = new Date();

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  activities.unshift(time + " - " + message);

  localStorage.setItem("activities", JSON.stringify(activities));

  displayActivities();
}

function displayActivities() {
  const activityLog = document.getElementById("activityLog");

  activityLog.innerHTML = "";

  if (activities.length === 0) {
    activityLog.innerHTML = `
      <div class="activity-item">No recent activity</div>
    `;
    return;
  }

  activities.forEach(function(activity) {
    const div = document.createElement("div");
    div.className = "activity-item";
    div.innerText = activity;
    activityLog.appendChild(div);
  });
}

function clearAllRateCards() {
  const confirmDelete = confirm("Are you sure you want to delete all rate cards?");

  if (confirmDelete) {
    rateCards = [];
    saveData();
    displayRateCards();
    updateDashboard();
  }
}

displayRateCards();

function updateDashboard() {

  document.getElementById("totalRoutes").innerText =
  rateCards.length;

  const categories =
  [...new Set(rateCards.map(card => card.category))];

  document.getElementById("totalCategories").innerText =
  categories.length;

  const services =
  [...new Set(rateCards.map(card => card.serviceType))];

  document.getElementById("totalServices").innerText =
  services.length;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

function searchRateCards() {
  const searchValue = document.getElementById("searchInput").value.toLowerCase();

  const filteredCards = rateCards.filter(function(card) {
    return card.origin.toLowerCase().includes(searchValue) ||
           card.destination.toLowerCase().includes(searchValue) ||
           card.category.toLowerCase().includes(searchValue) ||
           card.serviceType.toLowerCase().includes(searchValue);
  });

  displayFilteredCards(filteredCards);
}
function addActivity(message) {
  const now = new Date();

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  activities.unshift(time + " - " + message);

  localStorage.setItem("activities", JSON.stringify(activities));

  displayActivities();
}

function displayActivities() {
  const activityLog = document.getElementById("activityLog");

  activityLog.innerHTML = "";

  if (activities.length === 0) {
    activityLog.innerHTML = `
      <div class="activity-item">No recent activity</div>
    `;
    return;
  }

  activities.forEach(function(activity) {
    const div = document.createElement("div");
    div.className = "activity-item";
    div.innerText = activity;
    activityLog.appendChild(div);
  });
}

addActivity("Added route " + origin + " to " + destination);
addActivity("Updated route " + origin + " to " + destination);

function displayFilteredCards(cards) {
  rateTable.innerHTML = "";

  if (cards.length === 0) {
    rateTable.innerHTML = `
      <tr>
        <td colspan="7">No matching records found</td>
      </tr>
    `;
    return;
  }

  cards.forEach(function(card) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${card.origin}</td>
      <td>${card.destination}</td>
      <td>${card.minWeight} - ${card.maxWeight} KG</td>
      <td>${card.category}</td>
      <td>${card.serviceType}</td>
      <td>₹${card.rate}</td>
      <td>
        <button class="edit-btn" onclick="editRateCard(${card.id})">Edit</button>
      </td>
    `;

    if (editId === null) {
  rateCards.push(rateCard);
} else {
  rateCards = rateCards.map(function(card) {
    if (card.id === editId) {
      rateCard.id = editId;
      return rateCard;
    }
    return card;
  });

  editId = null;
  document.querySelector("#rateForm button").innerText = "Add Rate Card";
}
  });
}

function clearSearch() {
  document.getElementById("searchInput").value = "";
  displayRateCards();
}

function editRateCard(id) {
  const selectedCard = rateCards.find(function(card) {
    return card.id === id;
  });

  document.getElementById("origin").value = selectedCard.origin;
  document.getElementById("destination").value = selectedCard.destination;
  document.getElementById("minWeight").value = selectedCard.minWeight;
  document.getElementById("maxWeight").value = selectedCard.maxWeight;
  document.getElementById("category").value = selectedCard.category;
  document.getElementById("serviceType").value = selectedCard.serviceType;
  document.getElementById("rate").value = selectedCard.rate;

  editId = id;

  document.querySelector("#rateForm button").innerText = "Update Rate Card";
}
function printQuotation() {
  const quoteResult = document.getElementById("quoteResult").innerHTML;

  if (quoteResult.trim() === "") {
    alert("Please generate quotation first");
    return;
  }

  const printWindow = window.open("", "", "width=700,height=600");

  printWindow.document.write(`
    <html>
    <head>
      <title>Quotation</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 30px;
        }

        h1 {
          color: #1e3a8a;
          text-align: center;
        }

        .box {
          border: 2px solid #1e3a8a;
          padding: 25px;
          border-radius: 12px;
          font-size: 18px;
        }
      </style>
    </head>
    <body>
      <h1>Route-wise Rate Card Quotation</h1>
      <div class="box">
        ${quoteResult}
      </div>
    </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.print();
}
displayActivities();