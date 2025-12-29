function updateLayout() {
  const container = document.getElementById("container");
  const boxes = document.querySelectorAll(".box");

  if (window.innerWidth < 600) {
    container.style.flexDirection = "column";
    boxes.forEach(box => {
      box.style.flex = "1 1 100%";
    });
  } else {
    container.style.flexDirection = "row";
    boxes.forEach(box => {
      box.style.flex = "1 1 45%";
    });
  }
}

// Initial layout
updateLayout();

// Update on resize
window.addEventListener("resize", updateLayout);
