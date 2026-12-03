let digit= 0;
let phoneNumber= "";
let washing= false;
let timerId;
let rotation= 0;

let screen = document.getElementById("digit");
let phone = document.getElementById("phone-number");
let arrow = document.getElementById("arrows");

document.getElementById("plus").addEventListener("click", addDigit);
document.getElementById("minus").addEventListener("click", removeDigit);
document.getElementById("start").addEventListener("click", startCycle);

function addDigit() {
    if (!washing && digit < 9 && phoneNumber.length < 10) {
        digit = digit + 1;
        screen.textContent = digit;
    }
}

function removeDigit() {
    if (!washing && digit > 0 && phoneNumber.length < 10) {
        digit = digit - 1;
        screen.textContent = digit;
    }
}

function startCycle() {
    if (!washing && phoneNumber.length < 10) {
        washing = true;
        timerId= setInterval(spinArrows, 50);
    }
}

function spinArrows() {
    rotation = rotation + 12;
    arrow.style.transform = "rotate(" + rotation + "deg)";

    if (rotation === 720) {
        clearInterval(timerId);

    phoneNumber = phoneNumber + digit;
    phone.textContent = phoneNumber;

    digit = 0;
    screen.textContent = digit;

    rotation= 0;
    washing = false;

    }
}
    



