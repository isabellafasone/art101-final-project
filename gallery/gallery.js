// music // 
let sound = $("#sound")[0];

$("#play-button").click(function () {
    sound.play(); 
});

$("#pause-button").click(function () {
    sound.pause(); 
});

$("#stop-button").click(function () {
    sound.pause();
    sound.currentTime = 0; 
    $("#status").text("Not playing.");
});

$("#sound").on("playing", function () {
    $("#status").text("Playing.");
});
$("#sound").on("pause", function () {
    $("#status").text("Not playing.");
});
$("#sound").on("ended", function () {
    $("#status").text("Finished.");
});

//gallery//
const currentIndexes = {
eytan: 0,
dylan: 0,
issy: 0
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

