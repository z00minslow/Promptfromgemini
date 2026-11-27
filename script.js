const count = document.getElementById("counter");
const area = document.getElementById("text");
const clear = document.getElementById("clear");

area.addEventListener("input", function() {
    count.textContent = area.value.length;
});

clear.addEventListener("click", function() { 
    area.value = "";
    count.textContent = 0;
});