/* gallery.js FIX FINAL */

function updateGalleryTime(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    document.getElementById(
        "galleryTime"
    ).innerText =
    `${hours}:${minutes}`;

}

setInterval(updateGalleryTime,1000);

updateGalleryTime();

/* ELEMENTS */

const photos =
document.querySelectorAll(
    ".photo"
);

const viewer =
document.getElementById(
    "viewer"
);

const viewerImg =
document.getElementById(
    "viewerImg"
);

/* OPEN */

photos.forEach(photo=>{

    photo.addEventListener(
        "click",
        ()=>{

            const img =
            photo.querySelector("img");

            viewer.style.display =
            "flex";

            viewerImg.src =
            img.src;

        }
    );

});

/* CLOSE */

viewer.addEventListener(
    "click",
    ()=>{

        viewer.style.display =
        "none";

    }
);
/* BACK HOME */

function goHome(){

    window.location.href =
    "index.html";

}