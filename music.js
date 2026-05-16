/* music.js FULL FIX */

function updateMusicTime(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    document.getElementById(
        "musicTime"
    ).innerText =
    `${hours}:${minutes}`;

}

setInterval(updateMusicTime,1000);

updateMusicTime();

/* SONGS */

const songs = [

    {
        title:"House Of Cards",
        artist:"Radiohead",
        src:"House Of Cards.m4a",
        cover:"cover1.jpg"
    },

    {
        title:"Nude",
        artist:"Radiohead",
        src:"Nude.m4a",
        cover:"cover1.jpg"
    },

    {
        title:"Idioteque",
        artist:"Radiohead",
        src:"Idioteque.m4a",
        cover:"cover2.webp"
    }


];

/* ELEMENTS */

const audio =
document.getElementById(
    "audio"
);

const cover =
document.getElementById(
    "cover"
);

const title =
document.getElementById(
    "title"
);

const artist =
document.getElementById(
    "artist"
);

const playBtn =
document.getElementById(
    "playBtn"
);

const progress =
document.getElementById(
    "progress"
);

const screen =
document.querySelector(
    ".screen"
);

let currentSong = 0;

let isPlaying = false;

/* LOAD */

function loadSong(index){

    const song =
    songs[index];

    title.innerText =
    song.title;

    artist.innerText =
    song.artist;

    cover.src =
    song.cover;

    audio.src =
    song.src;

    screen.style.background =
    `
    linear-gradient(
    to bottom,
    rgba(0,0,0,.45),
    rgba(0,0,0,.75)),
    url('${song.cover}')
    center/cover
    `;

}

loadSong(currentSong);

/* PLAY */

async function togglePlay(){

    if(isPlaying){

        audio.pause();

        playBtn.innerText =
        "▶";

        isPlaying = false;

    }

    else{

        try{

            await audio.play();

            playBtn.innerText =
            "❚❚";

            isPlaying = true;

        }

        catch(error){

            console.log(error);

        }

    }

}

/* NEXT */

async function nextSong(){

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong(currentSong);

    await audio.play();

    playBtn.innerText =
    "❚❚";

    isPlaying = true;

}

/* PREV */

async function prevSong(){

    currentSong--;

    if(currentSong < 0){

        currentSong =
        songs.length - 1;

    }

    loadSong(currentSong);

    await audio.play();

    playBtn.innerText =
    "❚❚";

    isPlaying = true;

}

/* PROGRESS */

audio.addEventListener(
    "timeupdate",
    ()=>{

        const value =
        (audio.currentTime
        / audio.duration)
        * 100;

        progress.value =
        value || 0;

    }
);

/* SEEK */

progress.addEventListener(
    "input",
    ()=>{

        audio.currentTime =
        (progress.value / 100)
        * audio.duration;

    }
);

/* AUTO NEXT */

audio.addEventListener(
    "ended",
    ()=>{

        nextSong();

    }
);

/* BACK HOME */

function goHome(){

    window.location.href =
    "index.html";

}