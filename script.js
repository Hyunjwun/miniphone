/* script.js FINAL */

function updateTime(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    /* DAYS */

    const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    const dayName =
    days[now.getDay()];

    /* TIME */

    document.getElementById(
        "time"
    ).innerText =
    `${hours}:${minutes}`;

    document.getElementById(
        "statusTime"
    ).innerText =
    `${hours}:${minutes}`;

    /* DATE */

    document.querySelector(
        ".lock-date"
    ).innerText =
    dayName;

}

setInterval(
    updateTime,
    1000
);

updateTime();

/* ELEMENTS */

const slider =
document.getElementById(
    "unlockSlider"
);

const lockscreen =
document.getElementById(
    "lockscreen"
);

const homescreen =
document.getElementById(
    "homescreen"
);

let isDragging = false;

let startX;

/* START */

slider.addEventListener(
    "mousedown",
    startDrag
);

slider.addEventListener(
    "touchstart",
    startDrag
);

function startDrag(e){

    isDragging = true;

    startX =
    e.type === "touchstart"
    ? e.touches[0].clientX
    : e.clientX;

}

/* MOVE */

window.addEventListener(
    "mousemove",
    drag
);

window.addEventListener(
    "touchmove",
    drag
);

function drag(e){

    if(!isDragging) return;

    let clientX =
    e.type === "touchmove"
    ? e.touches[0].clientX
    : e.clientX;

    let move =
    clientX - startX;

    if(move < 0){
        move = 0;
    }

    if(move > 150){
        move = 150;
    }

    slider.style.left =
    move + "px";

    /* UNLOCK */

    if(move >= 150){

        homescreen.style.display =
        "block";

        lockscreen.style.opacity =
        "0";

        lockscreen.style.pointerEvents =
        "none";

    }

}

/* STOP */

window.addEventListener(
    "mouseup",
    stopDrag
);

window.addEventListener(
    "touchend",
    stopDrag
);

function stopDrag(){

    if(!isDragging) return;

    isDragging = false;

    if(lockscreen.style.pointerEvents
    !== "none"){

        slider.style.left =
        "0px";

    }

}

/* OPEN APP */

function openApp(link){

    window.location.href =
    link;

}