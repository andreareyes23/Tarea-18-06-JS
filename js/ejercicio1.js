//Un estacionamiento público cobra una tarifa fija dependiendo del tipo de vehículo que ingrese.
// Sin embargo, tienen una regla especial: los domingos el estacionamiento es completamente gratis para todos.
// Crea un programa que solicite el día de la semana y el tipo de vehículo (1: Motocicleta, 2: Auto, 3: Autobús).
// Si el día es "Domingo", el programa debe mostrar que el costo es $0.
// Si es cualquier otro día, debe usar una estructura switch para calcular el costo según el vehículo:
// Motocicleta = $5, Auto = $10, Autobús = $20.
// Si ingresan un tipo de vehículo no válido, debe mostrar un mensaje de error.

const dia = prompt("Ingrese el día actual");
const diaMinuscula = dia.toLowerCase();
if (
  diaMinuscula === "lunes" ||
  diaMinuscula === "martes" ||
  diaMinuscula === "miercoles" ||
  diaMinuscula === "jueves" ||
  diaMinuscula === "viernes" ||
  diaMinuscula === "sabado"
) {
  const vehiculo = prompt("Ingrese 1: Motocicleta - 2: Auto - 3: Autobus");
  switch (vehiculo) {
    case "1":
      alert("Costo de estacionamiento $5");
      break;
    case "2":
      alert("Costo de estacionamiento $10");
      break;
    case "3":
      alert("Costo de estacionamiento $20");
      break;
    default:
      alert("Opción incorrecta");
      break;
  }
} else {
  if (diaMinuscula === "domingo") {
    alert("Costo de estacionamiento $0");
  } else {
    alert("Día no válido");
  }
}
