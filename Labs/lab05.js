function askNumber(whatNumber) {
    let userNumber = prompt("Guess 1-10?");
    if(useNumber == whatNumber){
        $("#output-box").html("You got it!");
    }
    else{
        $("#output-box").html("Noooooope");
    }

}
$("#good-button").click(function () {
    askNumber(5);

});