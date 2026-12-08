
$(document).ready(function() {
  let envTitle = "Toxic Wasteland — Year 2160";
  let envElements = ["Rubble", "Abandoned City Ruins", "Parachute Medkit", "Scarps","Trash Can Lid"];
  let mainEntity = "Thyme (Survivor)";
  let scanCount = 0;

  $("#btn-event").click(function() {
    $("#output-box").html("Event: " + envTitle);
  });

  $("#btn-surrondings").click(function() {
    $("#output-box").html("Surrondings:" + envElements.join(", "));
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
});
