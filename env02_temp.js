
function checkTemp() {
  let userTemp = prompt("What’s the water temperature (°F)?");
  userTemp = Number(userTemp);

  if (userTemp <= 0 || isNaN(userTemp)) {
    $("#output").html("🤨 Please enter a real number for °F.");
    return;
  }

  if (userTemp < 60) {
    $("#output").html("❄️ Brrr! The reef feels awfully cold today. Perry’s hiding in the kelp.");
  } else if (userTemp >= 60 && userTemp <= 75) {
    $("#output").html("🌊 Perfect diving weather! Perry’s swimming well-tempered and happily.");
  } else {
    $("#output").html("🔥 HOT, HOT, HOT. Whoa! The reef feels tropical today!");
  }
}

$("#temp-button").click(function () {
  checkTemp();
});


$(".temp-card").hover(
  function () {
   
    $(this).addClass("glow").animate({ height: "+=6px" }, 120);
  },
  function () {
   
    $(this).removeClass("glow").animate({ height: "-=6px" }, 120);
  }
);


$(".temp-card").on("click", function () {
  const msg = $(this).data("msg");  
  $("#fish-output").html(msg);
});

$("#perry").dblclick(function () {
    $("#fish-output").html(
        "Perry (blue & yellow reef fish) is loving the cooler deep water today ❄️"
    );

    
    $("#perry").css("border-color", "#ff33cc");
    $("#spike").css("border-color", "#001f3f");
});


$("#spike").dblclick(function () {
    $("#fish-output").html(
        "Spike the purple tang is happiest in warmer reef-cave water 🌞"
    );

  
    $("#spike").css("border-color", "#ff33cc");
    $("#perry").css("border-color", "#001f3f");
});
