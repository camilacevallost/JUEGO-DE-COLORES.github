function colores() {

    var frutas = ["amarillo", "negro", "cafe", "rosado", "azul", "blanco"];
    var fruingresada;

    alert("BIENVENIDO JUGUEMOS A ADIVINAR EL COLOR");

    for (;;) {
        fruingresada = prompt("INGRESA UN COLOR EN minusculas");
    
        if (frutas.includes(fruingresada)) {
            alert("CORRECTO, ADIVINASTE EL COLOR");
            break;
        } else {
            alert("INCORRECTO NO SE ENCONTRO ESE COLOR, INTENTA OTRA VEZ");
        }
    }
    
}