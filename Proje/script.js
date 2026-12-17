$("#menuBtn").on("click", function () {
  $("#menu").toggleClass("open");
});

$(".choose").on("click", function () {
  $(".card").removeClass("selected");
  $(this).closest(".card").addClass("selected");
});

$("#contactForm").on("submit", function (event) {
  event.preventDefault();
  const name = $("#name").val().trim();
  if (name === "") {
    $("#status").text("Enter your name.");
    return;
  }
  $("#status").text(`Thank you, ${name}!`);
});
