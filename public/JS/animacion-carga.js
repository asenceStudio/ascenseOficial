function changeAnimation(type) {
  const arrow = document.querySelector(".arrow-svg");
  const buttons = document.querySelectorAll(".control-btn");

  // Remover clases de animación existentes
  arrow.className = "arrow-svg";

  // Agregar nueva clase de animación
  arrow.classList.add(type);

  // Actualizar botones activos
  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");
}
