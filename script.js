
function showPage(pageId) {
  var pages = document.getElementsByClassName("page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].style.display = "none";
  }
  document.getElementById(pageId).style.display = "block";
  window.scrollTo(0, 0);
}

function filterEvents(category) {
  var cards = document.getElementsByClassName("card");
  for (var i = 0; i < cards.length; i++) {
    if (category == "all" || cards[i].classList.contains(category)) {
      cards[i].style.display = "block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

function registerFor(eventName) {
  showPage("register");
  document.getElementById("event").value = eventName;
}

var registrations = JSON.parse(localStorage.getItem("registrations")) || [];

function showRegistrations() {
  var list = document.getElementById("list");
  list.innerHTML = "";
  for (var i = 0; i < registrations.length; i++) {
    var item = document.createElement("li");
    item.textContent = registrations[i].name + " - " + registrations[i].event;
    list.appendChild(item);
  }
}

document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stops page reload
  var name = document.getElementById("name").value;
  var eventName = document.getElementById("event").value;
  registrations.push({ name: name, event: eventName });
  localStorage.setItem("registrations", JSON.stringify(registrations));
  document.getElementById("message").textContent = "Thank you " + name + ", you are registered!";
  this.reset();
  showRegistrations();
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("contactMessage").textContent = "Thank you! (Demo form, message is not actually sent)";
  this.reset();
});

showRegistrations();