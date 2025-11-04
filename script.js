document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const res = document.getElementById("resultado");
  const section = document.querySelector(".calc-section");

  if (!form || !section) return;

  const operacion = section.dataset.op;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    let resultado;

    switch (operacion) {
      case "suma":
        resultado = num1 + num2;
        break;
      case "resta":
        resultado = num1 - num2;
        break;
      case "multiplicacion":
        resultado = num1 * num2;
        break;
      case "division":
        resultado = num2 === 0 ? "Error: División por 0" : num1 / num2;
        break;
      case "potencia":
        resultado = Math.pow(num1, num2);
        break;
      default:
        resultado = "Operación desconocida";
    }

    res.textContent = `Resultado: ${resultado}`;
  });
});
