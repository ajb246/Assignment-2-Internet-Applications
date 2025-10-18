document.getElementById("ReverseBtn").onclick = function() {
    let text = document.getElementById("userInput").value;
    let reversed = text.split("").reverse().join("");
    document.getElementById("reverseResult").textContent = "Reversed: " + reversed;

};
