// Light turns on and off

let lightsOn = true;

// Hover over light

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

// Click light

$("#light").click(function() {

    lightsOn = !lightsOn;

    $("#darkness").toggle();

    if (lightsOn === true) {
        $("#hover-text").text("Turn Off the Lights");
    } else {
        $("#hover-text").text("Turn On the Lights");
    }

});

// Hover over easel

$("#easel").hover(

    function() {

        $("#hover-text").text("Create Your Own Art");

        $(this).css("filter", "brightness(1) drop-shadow(0 0 8px rgba(200, 140, 40, 0.8))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);

// Hover over door

$("#door").hover(

    function() {

        $("#hover-text").text("Explore Our Gallery");

        $(this).css("filter", "drop-shadow(0 0 10px rgba(190, 145, 65, 0.85))");

    },

    function() {

        $("#hover-text").text("");

        $(this).css("filter", "");

    }

);
