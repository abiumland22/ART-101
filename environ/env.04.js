let environmentTitle = "matcha memory cafe";
let count = 0;
let memo = ["mmm so yummy!","I hope they add hojicha to the menu","I'm so stressed need to lock in but this brings me happiness","MATCHA IS LYFE!!!"];
let Aroma = {
    base:"marshmallow, studious vibes, earthy notes",
    main: "vanilla, ground matcha, sea salt",
    top:"fresh air, peace, green tea",
};


$("#memo").click(function () {
count = count + 1;
    let arrayPosition = count - 1;
    let memo = Aroma.memo[arrayPosition];

$("#output").html(message);

console.log(count);
console.log(memo[count-1]);
console.log(arrayPosition);

});

$("#aroma").click(function () {
    let message = "<p>what does it smell like in here?</p>";
    message = message + "<p>the base notes are: " + Aroma.base + ".</p>";
    message = message + "<p>the main scent is: " + Aroma.main + ".</p>";
    message = message + "<p>the lasting fragrance is: " + Aroma.top + ".</p>";

    $("#output").html(message);

});

$("#sip").click(function () {
count = count + 1; 
let arrayPosition = count - 1;
let message = count;

$("#output").html(message);

console.log(count);
console.log(arrayPosition);
});

function askNumber(whatNumber) {
    let userNumber = prompt("choose oat or whole");


    if (userNumber == whatNumber) {
        $("#output").html("coming right up!");
    }
    else {
        $("#output").html("sorry out of stock!");
    }
}


$("#good-button").click(function () {
    askNumber(oat);
});