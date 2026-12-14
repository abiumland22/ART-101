function askNumber(whatNumber) {
    let userNumber = prompt("Guess 1-10?");


    if (userNumber == whatNumber) {
        $("#output").html("Smarty pants");
    }
    else {
        $("#output").html("so close!");
    }
}


$("#good-button").click(function () {
    askNumber(7);
});
