let inputs = document.querySelectorAll(
  ".formulario input, .formulario textarea"
);
let botao = document.getElementById("botao");

botao.addEventListener("click", () => {
  inputs.forEach((input) => {
    const erro = input.nextElementSibling;

    if (input.value) {
      input.classList.remove("texto-vazio");
      input.classList.add("texto-preenchido");
      erro.style.display = "none";
    } else {
      input.classList.add("texto-vazio");
      input.classList.remove("texto-preenchido");
      erro.style.display = "block";
    }
  });
});
