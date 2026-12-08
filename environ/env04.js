$(document).ready(function() {
  let envTitle = "Toxic Wasteland — Year 2160";
  let envElements = ["Rubble", "Abandoned City Ruins", "Parachute Medkit", "Scraps", "Trash Can Lid"];
  let mainEntity = "Thyme (Survivor)";
  let scanCount = 0;

  $("#btn-event").click(function() {
    $("#output-box").html("Event: " + envTitle);
  });

  $("#btn-surrondings").click(function() {
    $("#output-box").html("Surroundings: " + envElements.join(", "));
  });

  $("#btn-count").click(function() {
    scanCount = scanCount + 1;
    $("#output-box").html("Supplies Spotted: " + scanCount);
  });

  $("#thyme-btn").click(function() {
    $("#output-box").html("Thyme: Tired from searching the city ruins and looking for a place to rest their nubs.");
  });

  $("#medkit-btn").click(function() {
    $("#output-box").html("Supply Medkit: Dropped by parachute—essential for treating acid burns.");
  });

  function askFeeling(whatFeeling) {
    let userNumber = prompt("Guess 1-10: What is Thyme feeling?");
    if (userNumber == whatFeeling) {
      $("#output-box").html("Thyme is cautious!");
    } else {
      $("#output-box").html("Thyme is feeling bold!");
    }
  }

  $("#good-button").click(function() {
    askFeeling(7);
  });
});
