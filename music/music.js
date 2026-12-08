// music //

// jQuery returns a collection; [0] gets the audio element itself.
let sound = $("#sound")[0];

// List of songs.
let songs = [
    "sound/song1 copy.wav",
    "sound/song2 copy.wav",
    "sound/song3 copy.wav"
];

//list of titles
let songTitles = [
    "Mozart: Piano Quartet in G Minor",
    "Mozart: Piano Concerto No. 23 in A Major",
    "Mozart: Piano Trio in B-Flat Major"
];

let songImages = [
    "images/motzart copy.jpeg",
    "images/motzartconcerto copy.jpeg",
    "images/motzarttrio copy.jpeg"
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