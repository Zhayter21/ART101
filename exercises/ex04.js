let count = 0;
let colors= [ "Orchid", "Coral", "Hot Pink", "Plum"];
$("#needy-button").click( function() {
   $("#needy-button").html(" Oops Missed Me " + count + " times " + colors[count]);
    count=count+1;
});
let myCat={
   name: "Lazy",
   ears: 2,
   color: "pink",
   hasKittens: true,
   purr: function (){ console.log("purrrrrr")},
};
myCat.ears // will return 2
