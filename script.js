function calcular() {
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const fecha = document.getElementById("fecha").value;

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingrese una cantidad válida.");
        return;
    }

    if (!fecha) {
        alert("Seleccione una fecha.");
        return;
    }

    const PRECIO = 1200; //Será el precio de las acciones del cine
    let total = 0;

    const fechaObj = new Date(fecha);
    const diaSemana = fechaObj.getDay(); 
    // 0=Domingo, 1=Lunes y así hasta el domingo pero nos interesa el miércoles

    let entradasACobrar;

    // Miércoles 2x1 
    if (diaSemana === 3) {
        if (cantidad % 2 === 0) {
            entradasACobrar = cantidad / 2;
        } else {
            entradasACobrar = (cantidad + 1) / 2;
        }
    } else {
        entradasACobrar = cantidad;
    }

    let pagadas = 0;

    
    for (let i = 1; i <= cantidad; i++) {

        let edad = parseInt(prompt("Ingresa la edad del espectador " + i + ":"));
        while (isNaN(edad) || edad < 0 || edad > 99) { //hoy por hoy las personas de 100 años no van a pasar al cine XD
            edad = parseInt(prompt("Edad inválida. Ingresa nuevamente la edad del espectador " + i + ":"));
        }

        if (pagadas < entradasACobrar) {
            let precioFinal = PRECIO;

            if (edad < 12) {
                precioFinal = PRECIO * 0.80;
            } else if (edad > 65) {
                precioFinal = PRECIO * 0.70;
            }

            total += precioFinal;
            pagadas++;
        }
    }

    document.getElementById("resultado").innerText = "Total a pagar: " + total + "€";
}

//Hay un problema que no sé como resolver -> El usuario puede elegir fechas ilógicas de la función (ejemplo sería 01/01/1111) me gustaría que eso esté limitado a la fecha de ayer
