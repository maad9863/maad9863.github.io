let digit= 0;
let phoneNumber= "";
let count = 0;
let washing = false;
let fontSize = 40;
let timerId;
let rotation= 0;
let stage = 0;

if (window.innerWidth <= 600) {
    fontSize = 32;
}


let screen = document.getElementById("digit");
let phone = document.getElementById("phone-number");
let arrow = document.getElementById("arrows");

document.getElementById("plus").addEventListener("click", function() {
    if (!washing && digit < 9) {
        digit = digit +1;

        if (fontSize < 56) {
            fontSize = fontSize + 4;
        }

        screen.textContent = digit;
        screen.style.setProperty("font-size", fontSize + "px");
    }
});

document.getElementById("minus").addEventListener("click", function() {
    if (!washing &&digit > 0) {
        digit = digit -1;

        if (fontSize > 20) {
            fontSize = fontSize - 4;
        }

        screen.textContent = digit;
        screen.style.setProperty("font-size", fontSize + "px");
    }
});

document.getElementById("heavy-duty").addEventListener("click", function() {
    if (!washing) {
    digit = digit + 3;

    if (digit > 9) {
        digit = 9;
    }

    screen.textContent =digit;
}
});

document.getElementById("delicates").addEventListener("click", function() {
    if (!washing) {
        digit = digit - 3;
    

    if (digit < 0) {
        digit = 0;
    }

    screen.textContent =digit;
    }
});

function numberButtons(washingStatus) {
    washing = washingStatus;

    let opacity ="1";

    if (washing) {
        opacity = "0.45";
    }

    document.getElementById("plus").style.setProperty("opacity", opacity);
    document.getElementById("minus").style.setProperty("opacity", opacity);
    document.getElementById("heavy-duty").style.setProperty("opacity", opacity);
    document.getElementById("delicates").style.setProperty("opacity", opacity);
}

function changeButton(id, opacity) {
    document.getElementById(id).style.setProperty("opacity", opacity);
}

function changeLight(id, color) {
    document.getElementById(id).style.setProperty("background-color", color);
}

changeButton("start", "0.45");
changeButton("rinse", "0.45");
changeButton("spin", "0.45");
changeButton("drain", "0.45");
changeButton("open-door", "0.45");

function spinArrows() {
    rotation = rotation + 12;
    arrow.style.transform = "rotate(" + rotation + "deg)";
    arrow.style.setProperty("transform", "rotate(" + rotation + "deg)");
}

function stopArrows() {
    clearInterval(timerId);
    rotation = 0;
    arrow.style.setProperty("transform", "rotate(0deg)");
}

document.getElementById("add-detergent").addEventListener("click", function() {
    if (stage === 0) {
        stage = -1;

        numberButtons(true);
        changeButton("add-detergent", "0.45");

        setTimeout(function() {
            changeLight("detergent-light", "green");
            changeButton("start", "1");
            stage = 1;
        }, 1000);
    }
});

document.getElementById("start").addEventListener("click", function() {
    if (stage === 1) {
        stage = -1;

        changeButton("start", "0.45");
        changeLight("detergent-light", "#b5b5b5");

        timerId = setInterval(spinArrows, 50);

        setTimeout(function() {
            stopArrows();
            changeLight("wash-light", "green");
            changeButton("rinse", "1");
            stage =2;
        }, 4000);
    }
});

document.getElementById("rinse").addEventListener("click", function() {
    if (stage === 2) {
        stage = -1;

        changeButton("rinse", "0.45");
        changeLight("wash-light", "#b5b5b5");

        setTimeout(function() {
            changeLight("rinse-light", "green");
            changeButton("spin", "1");
            stage = 3;
        }, 1000);
    }
});


document.getElementById("spin").addEventListener("click", function() {
    if (stage === 3) {
        stage = -1;

        changeButton("spin", "0.45");
        changeLight("rinse-light", "#b5b5b5");
         
        timerId = setInterval(spinArrows, 50);

        setTimeout(function() {
            stopArrows();
            changeLight("spin-light", "green");
            changeButton("drain", "1");
            stage = 4;
        }, 3000);
    }
});

document.getElementById("drain").addEventListener("click", function() {
    if (stage === 4) {
        stage = -1;

        changeButton("drain", "0.45");
        changeLight("spin-light", "#b5b5b5");

        setTimeout(function() {
            changeLight("drain-light", "green");
            changeLight("ready-light", "green");
            changeButton("open-door", "1");
            stage = 5;
        }, 1000);
    }
});

document.getElementById("open-door").addEventListener("click", function() {
    if (stage === 5) {

        phoneNumber = phoneNumber + digit;
        count = count + 1;
        
        if (count === 3 || count === 6) {
            phoneNumber = phoneNumber + "-";
        }

        let formatted = phoneNumber;

        for (let i = count + 1; i <= 10; i++) {
            formatted = formatted + "_";
        

        if (i === 3 || i === 6) {
            formatted = formatted + "-";
        }
    }

    phone.textContent = formatted;


    digit =0;
    screen.textContent = digit;
    fontSize = 40;

    if(window.innerWidth <= 600) {
        fontSize = 32;
    }

    screen.style.setProperty("font-size", fontSize + "px");

    changeLight("drain-light", "#b5b5b5");
    changeLight("ready-light", "#b5b5b5");
    changeButton("open-door", "0.45");

    stage = -1;

    if (count < 10) {
        numberButtons(false);
        changeButton("add-detergent", "1");
        stage = 0;
}
    }
});