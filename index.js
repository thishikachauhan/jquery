$("h1").css("color", "white");

$(document).keypress(function(event){
    $("h1").text(event.key);
});

//if links are not on right position...then we use

// $(document).ready(function(){
//     $("h1").css("color","red");
// })

//setting properties...
console.log($("h1").css("font-size", "5rem"));

//adding class...