// music //
// jQuery returns a collection; [0] gets the audio element itself.
let sound = $("#sound")[0];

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

// These events report the audio's state, not just a button click.
$("#sound").on("playing", function () {
    $("#status").text("Playing.");
});
$("#sound").on("pause", function () {
    $("#status").text("Not playing.");
});
$("#sound").on("ended", function () {
    $("#status").text("Finished.");
});

/*clickable items*/

// clickables //
$("#easel").click(function() { 
    window.location.href = "painting/painting.html";
});

$("#door").click(function() {
    window.location.href = "gallery/gallery.html";
});


 // light turns on and off

let lightsOn = true;


// hover over light

$("#light").hover(

    function() {

        if (lightsOn === true) {
            $("#hover-text").text("Turn Off the Lights");
        } else {
            $("#hover-text").text("Turn On the Lights");
        }

        $(this).css("filter", "drop-shadow(0 0 12px rgba(200, 140, 40, 0.8))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);


// click light

$("#light").click(function() {

    lightsOn = !lightsOn;

    $("#darkness").toggle();

    if (lightsOn === true) {
        $("#hover-text").text("Turn Off the Lights");
    } else {
        $("#hover-text").text("Turn On the Lights");
    }

});


 // hover over first easel

$("#easel").hover(

    function() {

        $("#hover-text").text("Paint");

        $(this).css("filter", "brightness(1) drop-shadow(0 0 8px rgba(200, 140, 40, 0.8))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);

// hover over door

$("#door").hover(

    function() {

        $("#hover-text").text("See Gallery Works");

        $(this).css("filter", "brightness(1) drop-shadow(0 0 15px white)");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);


// hover over table //
$("#table").hover(

    function() {

        $("#hover-text").text("Gallery");

        $(this).css("filter", "brightness(1) drop-shadow(0 0 15px white)");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);
