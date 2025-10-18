document.getElementById("calcBtn").onclick = function() {
    let subtotalValue = document.getElementById("Subtotal").value;
    let tipValue = document.getElementById("tipPercentage").value;

    if (subtotalValue === "" || tipValue === "") {
        document.getElementById("tipresult").textContent = "fill in";
        return;
    }

    let subtotal = parseFloat(subtotalValue);
    let tip = parseFloat(tipValue)

    let total = subtotal + (subtotal * tip / 100);
    document.getElementById("tipresult").textContent = Math.round(total * 100) /100;


}