// Comment for javascript
function display() {
    let lowerInput = document.getElementById("lower_limit").value;  // To get the lower limit
    let upperInput = document.getElementById("upper_limit").value;  // To get the upper limit

    if (lowerInput === "" | upperInput === "") {
        alert("Du må fylle inn begge feltene!");
        return;
    }

    let lower = Number(lowerInput);
    let upper = Number(upperInput);

    if (!Number.isInteger(lower) || !Number.isInteger(upper)) {
        alert("Du må skrive inn heltall!");
        return;
    }

    if (lower > upper) {
        alert("Nedre grense kan ikke være større enn øvre grense!")
        return;
    }

    let random = Math.floor(Math.random() * (upper - lower + 1)) + lower;

    document.getElementById("result").textContent = random; // Displays / substitutes the old number with the new one
}