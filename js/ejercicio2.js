//Una tienda de mascotas ofrece descuentos especiales según el tipo de animal 
// para el que se compren productos. Pero hay una condición: 
// el descuento solo se aplica si el cliente es miembro del club de fidelidad de la tienda.  
// Crea un programa que tenga las variables: esMiembro (verdadero/falso) y tipoMascota ("perro", "gato", "ave")

//*Si el cliente no es miembro, el programa debe avisar que no tiene descuento (0%).
//*Si el cliente sí es miembro, se usa un switch para asignar el descuento: 
// Perros = 15%, Gatos = 10%, Aves = 5%. Cualquier otra mascota no tiene descuento.
//*Al final, el programa debe mostrar el porcentaje de descuento obtenido.

const esMiembro = prompt("¿Es miembro del club de fidelidad? verdadero - falso").toLowerCase();
let montoTotal =parseFloat(prompt ("Ingrese el monto a pagar"))
let montoAPAgar = 0
switch (esMiembro) {
    case "verdadero":
        let tipoMascota = prompt("Ingrese el tipo de mascota: 1-Perros 2-Gatos 3-Aves")
        switch (tipoMascota) {
            case "1":
                montoAPAgar=montoTotal - (montoTotal*15/100)
                alert(`Monto a pagar $${montoAPAgar}`)
                break;
            case "2":
                montoAPAgar=montoTotal - (montoTotal*10/100)
                alert(`Monto a pagar $${montoAPAgar}`)
                break;
            case "3":
                montoAPAgar=montoTotal - (montoTotal*5/100)
                alert(`Monto a pagar $${montoAPAgar}`)
                break;
            default:
                break;
        }
        break;
     case "falso":
        alert(`Monto a pagar $${montoTotal}`)
        break;    
    default:
        break;
}