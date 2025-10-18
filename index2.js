document.getElementById("checkBtn").onclick = function() {
    let numStr = document.getElementById("numberInput").value;
    if (numStr === "") {
        document.getElementById("palResult").textContent = "Enter a number";
        return;
    }
    let num = parseInt(numStr)
    let original = num;
    let reversed = 0;

    while (num > 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num / 10);
    }
    
    if (original === reversed) {
        document.getElementById("palResult").textContent = "This number is a Palindrome";
    } else {
        document.getElementById("palResult").textContent = "This is not a palindrome";
    }
}