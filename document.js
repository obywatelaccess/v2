var updateText = document.querySelector(".bottom_update_value");
updateText.innerHTML = localStorage.getItem("update");

var date = new Date();
var options = { year: "numeric", month: "2-digit", day: "2-digit" };

if (localStorage.getItem("cardUpdate") == null){
  localStorage.setItem("cardUpdate", "24.12.2024")
}

var update = document.querySelector(".update");
update.addEventListener('click', () => {
  var newDate = date.toLocaleDateString("pl-PL", options);
  localStorage.setItem("cardUpdate", newDate);
  updateText.innerHTML = newDate;

  scroll(0, 0)
});

document.querySelector('.bottom_update_value').innerHTML = localStorage.getItem('cardUpdate')
