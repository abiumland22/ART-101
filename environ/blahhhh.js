let count= 0

let environmentTitle = "matcha memory cafe";

let Memo = ["mmm so yummy!","I hope they add hojicha to the menu","I'm so stressed need to lock in but this brings me happiness","MATCHA IS LYFE!!!"];

let cafeAroma = {
    base: "marshmallow, studious vibes, earthy notes",
    main: "vanilla, ground matcha, sea salt",
    top: "fresh air, peace, green tea",
};


$("#memo").click(function () {

    count = count + 1;
    
    let arrayPosition = count - 1;

 let message = ""; 
         message = message + "<p> some notes left behind... " + Memo + ".</p>";

    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
});  

$("#aroma").click(function () {

    count = count + 1;

    let arrayPosition = count - 1;

 let message = ""; 
        message = message + "<p> the base notes are: " + cafeAroma.base + ".</p>";
        message = message + "<p>the main scent is: " + cafeAroma.main + ".</p>";
        message = message + "<p>the lingering fragrance is: " + cafeAroma.top + ".</p>";


    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
}); 

$("#sip").click(function () {

    count = count + 1;

    let arrayPosition = count - 1;

 let message = "<p>how many sips will you take? " + count + " times.</p>"; 

    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
}); 
