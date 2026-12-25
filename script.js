// Comment for javascript
function display() {
    let lower = Number(document.getElementById("lower_limit").value); // To get the lower limit
    let upper = Number(document.getElementById("upper_limit").value); // To get the upper limit

    let random = Math.floor(Math.random() * (upper - lower + 1)) + lower; // To generate the lower limit

    document.getElementById("result").textContent = random; // Displays / substitutes the old number with the new one
}