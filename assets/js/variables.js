let cedula = 1003194467;

document.getElementById("cedula").innerText = "Mi cedula es: " + cedula;
document.getElementById("cedula").style.fontFamily = "Verdana, Geneva, Tahoma, sans-serif" + cedula;

let nombres = "Duvan Javier";
let apellidos = "Joaqui Mamian";

document.getElementById("cadenas").innerHTML = "Declaracion de Variables: <br> Mi nombre es: " + nombres;
document.getElementById("cadenas2").innerHTML = "Mi apellido es: " + apellidos;

let num1 = 15;
let num2 = 25;

let suma = num1 + num2;

document.getElementById("operacion").innerHTML = "Numero1 = 15 y Numero2 = 25 y su suma es: " + suma;
window.confirm("Numero1 = 15 y Numero2 = 25 y su suma es correcta? " + suma);

let num3 = 50;
let num4 = 20;

let multiplicacion = num3 * num4;

document.getElementById("operacion2").innerHTML = "Numero3 = 50 y Numero4 = 20 y su multiplicacion es: " + multiplicacion;
window.confirm("Numero3 = 50 y Numero4 = 20 y su multiplicacion es correcta? " + multiplicacion);

