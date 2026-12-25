
$(".filter").on("click", function () {
  const type = this.dataset.type;

  document.querySelectorAll(".project").forEach(project => {
    project.hidden = type !== "all" && project.dataset.type !== type;
  });

  document.querySelectorAll(".filter").forEach(button => {
    button.className = "btn btn-outline-primary filter";
  });
  this.className = "btn btn-primary filter";

  $("#projectList").hide().fadeIn(300);
});


$("#orderForm").on("submit", function (event) {
  event.preventDefault();

  const order = {
    name: $("#name").val().trim(),
    email: $("#email").val().trim(),
    service: $("#service").val(),
    note: $("#note").val().trim()
  };

  if (order.name === "") {
    $("#status").text("Adınızı yazın.");
    return;
  }

  const selected = services.filter(service => {
    return service.name === order.service;
  });
  order.price = selected[0].price;

  orders.push(order);

  const item = document.createElement("li");
  item.textContent = `${order.name} (${order.email}): ${order.service}, ${order.price} AZN. ${order.note}`;
  $("#orderList").append(item);
  $("#count").text(orders.length);
  $("#status").text("Sifarişiniz qəbul edildi!");

  $("#name").val("");
  $("#email").val("");
  $("#note").val("");
});

$("#orderList").on("click", "li", function () {
  $(this).toggleClass("done");
});

$("#year").text(new Date().getFullYear());
