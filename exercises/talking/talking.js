// A says
let messagesA=[" hi finn", " are we pancakes?" , " but ur a human", " siiick what do we do?" ];
let counterA=0

// B says
let messagesB=[" hi jake", " i think so dude", " and ur a dog", ];
let counterB=0


// when A is clicked
// A speaks when counterA = counterB
$("#character-a").click(function(){

    if (counterA == 3) { 
        $("#answers").css("display", "flex");
        $("#chat").append("<p>jake:" + messagesA[counterA]+ "</p> ");
        counterA=counterA+1;
        counterB=1000;
    }

    else if(counterA == counterB) {
        $("#chat").append("<p>jake:" + messagesA[counterA]+ "</p> ");

        counterA=counterA+1;
    }


});

// when B is clicked 
// B speaks when counterB < counterA
$("#character-b").click(function(){

    if(counterB < counterA) {

        $("#chat").append("<p>finn:" + messagesB[counterB]+ "</p> ");

        counterB=counterB+1;
    }

});


// make the color buttons work (doesnt work)


$("#answer-green").click(function () {

    $("body").css( "background-color", "green" );
    $("#chat").append("<p>finn: untz untz untz</p> ");
    $("#answers").css("display", "none");



});

$("#answer-pink").click(function () {

    $("body").css( "background-color", "pink" );
    $("#chat").append("<p>finn: da sprinklerrr</p> ");
    $("#answers").css("display", "none");



});