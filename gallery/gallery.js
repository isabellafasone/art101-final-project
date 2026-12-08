// music //

// jQuery returns a collection; [0] gets the audio element itself.
let sound = $("#sound")[0];

// List of songs.
let songs = [
    "music/song1.wav",
    "music/song2.wav",
    "music/song3.wav"
];

//list of titles
let songTitles = [
    "Mozart: Piano Quartet in G Minor",
    "Mozart: Piano Concerto No. 23 in A Major",
    "Mozart: Piano Trio in B-Flat Major"
];

let songImages = [
    "images/motzart.jpeg",
    "images/motzartconcerto.jpeg",
    "images/motzarttrio.jpeg"
];

// Start with the first song.
let currentSong = 0;

// .click(...) runs this function when Play is clicked.
$("#play-button").click(function () {
    sound.play(); // Start or resume from the current position.
});

$("#pause-button").click(function () {
    sound.pause(); // Keep the current playback position.
});

$("#stop-button").click(function () {
    sound.pause();
    sound.currentTime = 0; // Playback positions are measured in seconds.
    $("#status").text("Not playing.");
});

// Skip to the next song.
$("#skip-button").click(function () {
    sound.pause();

    currentSong = currentSong + 1;

    // Skip back to the first song after the last song.
    if (currentSong === songs.length) {
        currentSong = 0;
    }

    sound.src = songs[currentSong];
    sound.currentTime = 0;
    sound.play();
});

// These events report the audio's state, not just a button click.
$("#sound").on("playing", function () {
    $("#status").text("Playing: " + songTitles[currentSong]);
    $("#song-image").attr("src", songImages[currentSong]);
});

$("#sound").on("pause", function () {
    $("#status").text("Not playing.");
});

$("#sound").on("ended", function () {
    $("#status").text("Finished.");
});

$("#back-button").click(function () {
    window.location.href = "../index.html";
});

// gallery //

const currentIndexes = {
    eytan: 0,
    dylan: 0,
    issy: 0,
    elyse: 0,
};

function moveSlide(artist, direction) {
    const track = document.getElementById(artist + '-track');
    const slides = track.querySelectorAll('img');
    const totalSlides = slides.length;

    currentIndexes[artist] += direction;

    if (currentIndexes[artist] < 0) {
        currentIndexes[artist] = totalSlides - 1;
    } else if (currentIndexes[artist] >= totalSlides) {
        currentIndexes[artist] = 0;
    }

    track.style.transform = `translateX(-${currentIndexes[artist] * 100}%)`;
}