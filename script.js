var buttons = document.querySelectorAll(".select");
var cards = document.querySelectorAll(".item");
var petCounter = document.getElementById("petCounter");

console.log("Buttons:", buttons.length, "| Cards:", cards.length);


buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        var selected = button.name;

        console.log("Category:" + selected);

        var visibleCount = 0;
        if (selected === "all") {
            cards.forEach(function(card) {
                card.style.display = "block";
                visibleCount += 1;
            });
            } 
        else {
            cards.forEach(function(card) {
                if (card.classList.contains(selected)) {
                    card.style.display = "block";
                    visibleCount += 1;
                } else {
                    card.style.display = "none";
                }
            });
            }

        if (selected === "all") {
            petCounter.textContent = "Showing all " + visibleCount + " pets";
        } else {
            petCounter.textContent = "Showing " + visibleCount + " " + selected + "s";
        }


    });
});
