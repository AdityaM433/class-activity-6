// IMAGE ROLLOVER EFFECT
const image = document.getElementById("rollImage");

image.addEventListener("mouseover", function() {
    image.src = "a91150b0-96c6-11ef-b667-233b1e8af4b3.jpg";
});

image.addEventListener("mouseout", function() {
    image.src = "[CITYPNG.COM]F1 The Official Formula 1 Logo - 2000x2000.png";
});


// BUTTON COLOR CHANGE
const colorButton = document.getElementById("colorButton");

colorButton.addEventListener("click", function() {
    colorButton.style.backgroundColor = "#2f1b12";
});


// FORM VALIDATION
const submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", function() {
    
    const name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please enter your name!");
    } else {
        alert("Hello, " + name + "!");

        for (let i = 0; i < 3; i++) {
            console.log("Welcome message logged " + (i + 1) + " times.");
        }
    }
});
