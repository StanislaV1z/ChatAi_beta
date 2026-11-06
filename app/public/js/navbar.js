const userButton = document.getElementById("userButton");
const dropdown = document.querySelector(".dropdown");
const dropdownMenu = document.getElementById("dropdownMenu");

userButton.addEventListener("click", () => {
    dropdownMenu.classList.toggle("active");
});

document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
        dropdownMenu.classList.remove("active");
    }
});