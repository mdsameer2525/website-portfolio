// jQuery is used for the responsive navigation and small page interactions.
$(document).ready(function () {
  $(".menu-toggle").on("click", function () {
    $("body").toggleClass("menu-open");
  });

  $(".nav-links a").on("click", function () {
    $("body").removeClass("menu-open");
  });

  $("#year").text(new Date().getFullYear());

  // Smoothly reveal cards as the page loads.
  $(".feature-card, .project-card").each(function (index) {
    $(this).css({ opacity: 0, transform: "translateY(12px)" });
    const card = $(this);
    setTimeout(function () {
      card.css({ transition: "opacity .45s ease, transform .45s ease", opacity: 1, transform: "translateY(0)" });
    }, 100 * index);
  });
});
