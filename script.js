const button = document.getElementById("hoverBtn");

button.addEventListener("mouseover", function() {
    button.style.backgroundColor = "red";
});

button.addEventListener("mouseout", function() {
    button.style.backgroundColor = "blue";
});