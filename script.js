
// JavaScript: Display current year

document.getElementById("year")?.textContent =
    new Date().getFullYear();


// jQuery: Welcome animation

$(document).ready(function() {

    $(".hero-content").hide();

    $(".hero-content").fadeIn(1200);


    // jQuery: Card hover animation

    $(".card").hover(

        function() {
            $(this).css("box-shadow",
                "0 10px 30px #9879f555");
        },

        function() {
            $(this).css("box-shadow", "none");
        }

    );

});
