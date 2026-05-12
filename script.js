 const boton = document.getElementById("btnCalcular");

boton.addEventListener("click", calcularEvaluacion);

function calcularEvaluacion() {

  const nombre = document.getElementById("nombre").value.trim();
  const sucursal = document.getElementById("sucursal").value.trim();

  const erroresDiv = document.getElementById("errores");
  const resultadoDiv = document.getElementById("resultado");

  erroresDiv.innerHTML = "";
  resultadoDiv.className = "oculto";

  let errores = [];

  // VALIDAR DATOS

  if (nombre === "") {
    errores.push("El nombre del cliente es obligatorio.");
  }

  if (sucursal === "") {
    errores.push("La sucursal visitada es obligatoria.");
  }

  let sumaPesos = 0;
  let satisfaccionFinal = 0;

  // RECORRER LOS 5 CRITERIOS

  for (let i = 1; i <= 5; i++) {

    const puntaje = parseFloat(
      document.getElementById(`calif${i}`).value
    );

    const peso = parseFloat(
      document.getElementById(`peso${i}`).value
    );

    // VALIDAR PUNTAJE

    if (isNaN(puntaje) || puntaje < 1 || puntaje > 5) {
      errores.push(
        `La calificación del criterio ${i} debe estar entre 1 y 5.`
      );
    }

    // VALIDAR PESO

    if (isNaN(peso) || peso < 0 || peso > 100) {
      errores.push(
        `El peso del criterio ${i} debe estar entre 0 y 100.`
      );
    }

    sumaPesos += peso;

    satisfaccionFinal += puntaje * (peso / 100);
  }

  // MOSTRAR SUMA

  document.getElementById("suma").textContent = `${sumaPesos}%`;

  // VALIDAR SUMA TOTAL

  if (sumaPesos !== 100) {
    errores.push(
      `Los pesos deben sumar 100% (actual: ${sumaPesos}%).`
    );
  }

  // MOSTRAR ERRORES

  if (errores.length > 0) {

    let listaErrores = "<ul>";

    errores.forEach(error => {
      listaErrores += `<li>${error}</li>`;
    });

    listaErrores += "</ul>";

    erroresDiv.innerHTML = listaErrores;

    return;
  }

  // CATEGORÍAS

  let categoria = "";
  let claseColor = "";

  if (satisfaccionFinal >= 4.5) {
    categoria = "Excelente";
    claseColor = "excelente";
  }
  else if (satisfaccionFinal >= 3.5) {
    categoria = "Buena";
    claseColor = "bueno";
  }
  else if (satisfaccionFinal >= 2.5) {
    categoria = "Regular";
    claseColor = "regular";
  }
  else {
    categoria = "Deficiente";
    claseColor = "insuficiente";
  }

  // MOSTRAR RESULTADO

  resultadoDiv.className = claseColor;

  resultadoDiv.innerHTML = `
    <p><strong>Cliente:</strong> ${nombre}</p>
    <p><strong>Sucursal:</strong> ${sucursal}</p>
    <p><strong>Satisfacción Final:</strong> ${satisfaccionFinal.toFixed(2)}</p>
    <p><strong>Categoría:</strong> ${categoria}</p>
  `;
}