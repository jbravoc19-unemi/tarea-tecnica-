// ================== BLOQUE A – Condicionales ==================

function ejercicio1() {
  let num = parseInt(prompt("Ingrese un número:"));
  if (num > 0) {
    alert("El número " + num + " es positivo.");
  } else if (num < 0) {
    alert("El número " + num + " es negativo.");
  } else {
    alert("El número es neutro (0).");
  }
}

function ejercicio2() {
  let cant = parseInt(prompt("Ingrese la cantidad de lápices:"));
  let precio;
  if (cant >= 1000) {
    precio = 0.85;
  } else {
    precio = 0.90;
  }
  let total = cant * precio;
  alert("Total a pagar: $" + total.toFixed(2));
}

function ejercicio3() {
  let precio = parseFloat(prompt("Ingrese el precio del traje:"));
  let descuento;
  if (precio > 2500) {
    descuento = 0.15;
  } else {
    descuento = 0.08;
  }
  let final = precio - (precio * descuento);
  alert("Precio final: $" + final.toFixed(2));
}

function ejercicio4() {
  let tipo = prompt("Tipo de autobús (A/B/C):").toUpperCase();
  let km = parseFloat(prompt("Ingrese la distancia (km):"));
  let personas = parseInt(prompt("Ingrese la cantidad de personas:"));
  if (personas < 20) {
    personas = 20;
  }

  let tarifa;
  if (tipo === "A") tarifa = 2.0;
  else if (tipo === "B") tarifa = 2.5;
  else tarifa = 3.0;

  let total = tarifa * km * personas;
  let porPersona = total / personas;

  alert("Costo total: $" + total.toFixed(2) + " – Costo por persona: $" + porPersona.toFixed(2));
}

function ejercicio5() {
  let cita = parseInt(prompt("Ingrese el número de la cita:"));
  let costo;
  if (cita >= 1 && cita <= 3) costo = 200;
  else if (cita <= 5) costo = 150;
  else if (cita <= 8) costo = 100;
  else costo = 50;

  let acumulado = 0;
  for (let i = 1; i <= cita; i++) {
    if (i <= 3) acumulado += 200;
    else if (i <= 5) acumulado += 150;
    else if (i <= 8) acumulado += 100;
    else acumulado += 50;
  }
  alert("Costo cita " + cita + ": $" + costo + " – Acumulado: $" + acumulado);
}

function ejercicio6() {
  let clave = parseInt(prompt("Ingrese la clave (1–6):"));
  let mp = parseFloat(prompt("Ingrese el costo de materia prima:"));

  let manoObra;
  let gastos;

  if (clave === 1 || clave === 2) {
    manoObra = mp * 0.8;
    gastos = mp * 0.28;
  } else if (clave === 3 || clave === 4) {
    manoObra = mp * 0.75;
    gastos = mp * 0.35;
  } else {
    manoObra = mp * 0.85;
    gastos = mp * 0.30;
  }

  let costo = mp + manoObra + gastos;
  let venta = costo * 1.45;

  alert("Costo producción = $" + costo.toFixed(2) + " – Precio de venta = $" + venta.toFixed(2));
}

function ejercicio7() {
  let tipo = parseInt(prompt("Tipo de tarjeta (1–3, otro):"));
  let credito = parseFloat(prompt("Ingrese crédito actual:"));

  let aumento;
  if (tipo === 1) aumento = 0.25;
  else if (tipo === 2) aumento = 0.35;
  else if (tipo === 3) aumento = 0.40;
  else aumento = 0.50;

  let nuevo = credito * (1 + aumento);
  alert("Nuevo crédito: $" + nuevo.toFixed(2));
}

function ejercicio8() {
  let peso = parseFloat(prompt("Ingrese el peso del paquete (kg):"));
  let zona = prompt("Ingrese la zona (América, Europa, Asia, África):");

  if (peso > 5) {
    alert("Error: el paquete excede el límite de 5kg.");
    return;
  }

  let tarifa;
  if (zona === "Europa") tarifa = 60;
  else if (zona === "América") tarifa = 40;
  else if (zona === "Asia") tarifa = 70;
  else if (zona === "África") tarifa = 50;
  else tarifa = 0;

  let total = peso * tarifa;
  alert("Costo envío: $" + total.toFixed(2));
}

function ejercicio9() {
  let edad = parseInt(prompt("Ingrese la edad:"));
  let cat;
  if (edad >= 1 && edad <= 3) cat = "Infante";
  else if (edad <= 13) cat = "Niño";
  else if (edad <= 17) cat = "Adolescente";
  else if (edad <= 35) cat = "Joven";
  else if (edad <= 64) cat = "Adulto";
  else cat = "Adulto mayor";

  alert(cat);
}

function ejercicio10() {
  let num = parseInt(prompt("Ingrese un número (1-7):"));
  let dias = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  if (num >= 1 && num <= 7) {
    alert(dias[num]);
  } else {
    alert("Número inválido");
  }
}
// ================== BLOQUE B – Ciclos ==================

function ejercicioB1() {
  let N = parseInt(prompt("Ingrese la cantidad de números:"));
  for (let i = 1; i <= N; i++) {
    let num = parseInt(prompt("Número " + i + ":"));
    if (num > 0) {
      alert(num + " es positivo");
    } else if (num < 0) {
      alert(num + " es negativo");
    } else {
      alert(num + " es neutro");
    }
  }
}

function ejercicioB2() {
  let N = parseInt(prompt("Ingrese la cantidad de pedidos:"));
  for (let i = 1; i <= N; i++) {
    let cant = parseInt(prompt("Pedido " + i + " – cantidad de lápices:"));
    let precio;
    if (cant >= 1000) {
      precio = 0.85;
    } else {
      precio = 0.90;
    }
    let total = cant * precio;
    alert("Pedido " + i + ": $" + total.toFixed(2));
  }
}

function ejercicioB3() {
  let N = parseInt(prompt("Ingrese la cantidad de trajes:"));
  for (let i = 1; i <= N; i++) {
    let precio = parseFloat(prompt("Traje " + i + " – precio:"));
    let descuento;
    if (precio > 2500) descuento = 0.15;
    else descuento = 0.08;
    let final = precio - (precio * descuento);
    alert("Traje " + i + ": $" + final.toFixed(2));
  }
}

function ejercicioB4() {
  let N = parseInt(prompt("Ingrese la cantidad de viajes:"));
  for (let i = 1; i <= N; i++) {
    let tipo = prompt("Viaje " + i + " – tipo de autobús (A/B/C):").toUpperCase();
    let km = parseFloat(prompt("Distancia en km:"));
    let personas = parseInt(prompt("Cantidad de personas:"));
    if (personas < 20) personas = 20;

    let tarifa;
    if (tipo === "A") tarifa = 2.0;
    else if (tipo === "B") tarifa = 2.5;
    else tarifa = 3.0;

    let total = tarifa * km * personas;
    alert("Viaje " + i + ": Total $" + total.toFixed(2) + " – Por persona $" + (total/personas).toFixed(2));
  }
}

function ejercicioB5() {
  let N = parseInt(prompt("Ingrese la cantidad de pacientes:"));
  for (let i = 1; i <= N; i++) {
    let cita = parseInt(prompt("Paciente " + i + " – número de cita:"));
    let costo;
    if (cita >= 1 && cita <= 3) costo = 200;
    else if (cita <= 5) costo = 150;
    else if (cita <= 8) costo = 100;
    else costo = 50;

    alert("Paciente " + i + ": cita " + cita + " – Costo $" + costo);
  }
}

function ejercicioB6() {
  let N = parseInt(prompt("Ingrese la cantidad de artículos:"));
  for (let i = 1; i <= N; i++) {
    let clave = parseInt(prompt("Artículo " + i + " – clave (1-6):"));
    let mp = parseFloat(prompt("Costo de materia prima:"));

    let manoObra;
    let gastos;
    if (clave === 1 || clave === 2) {
      manoObra = mp * 0.8;
      gastos = mp * 0.28;
    } else if (clave === 3 || clave === 4) {
      manoObra = mp * 0.75;
      gastos = mp * 0.35;
    } else {
      manoObra = mp * 0.85;
      gastos = mp * 0.30;
    }

    let costo = mp + manoObra + gastos;
    let venta = costo * 1.45;
    alert("Artículo " + i + ": Precio de venta $" + venta.toFixed(2));
  }
}

function ejercicioB7() {
  let N = parseInt(prompt("Ingrese la cantidad de clientes:"));
  for (let i = 1; i <= N; i++) {
    let tipo = parseInt(prompt("Cliente " + i + " – tipo de tarjeta:"));
    let credito = parseFloat(prompt("Crédito actual:"));
    let aumento;
    if (tipo === 1) aumento = 0.25;
    else if (tipo === 2) aumento = 0.35;
    else if (tipo === 3) aumento = 0.40;
    else aumento = 0.50;

    let nuevo = credito * (1 + aumento);
    alert("Cliente " + i + ": Nuevo crédito $" + nuevo.toFixed(2));
  }
}

function ejercicioB8() {
  let N = parseInt(prompt("Ingrese la cantidad de paquetes:"));
  for (let i = 1; i <= N; i++) {
    let peso = parseFloat(prompt("Paquete " + i + " – peso en kg:"));
    let zona = prompt("Zona (América, Europa, Asia, África):");

    if (peso > 5) {
      alert("Paquete " + i + ": Error, excede 5kg");
    } else {
      let tarifa;
      if (zona === "Europa") tarifa = 60;
      else if (zona === "América") tarifa = 40;
      else if (zona === "Asia") tarifa = 70;
      else if (zona === "África") tarifa = 50;
      else tarifa = 0;

      let total = peso * tarifa;
      alert("Paquete " + i + ": Costo $" + total.toFixed(2));
    }
  }
}

function ejercicioB9() {
  let N = parseInt(prompt("Ingrese la cantidad de personas:"));
  for (let i = 1; i <= N; i++) {
    let edad = parseInt(prompt("Persona " + i + " – edad:"));
    let cat;
    if (edad >= 1 && edad <= 3) cat = "Infante";
    else if (edad <= 13) cat = "Niño";
    else if (edad <= 17) cat = "Adolescente";
    else if (edad <= 35) cat = "Joven";
    else if (edad <= 64) cat = "Adulto";
    else cat = "Adulto mayor";

    alert("Persona " + i + ": " + cat);
  }
}

function ejercicioB10() {
  let N = parseInt(prompt("Ingrese la cantidad de números:"));
  let dias = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  for (let i = 1; i <= N; i++) {
    let num = parseInt(prompt("Número " + i + ": (1-7)"));
    if (num >= 1 && num <= 7) {
      alert(dias[num]);
    } else {
      alert("Número inválido");
    }
  }
}
// ================== BLOQUE C – Arreglos ==================

function ejercicioC1() {
  let entrada = prompt("Ingrese números separados por coma:");
  let numeros = entrada.split(",");
  for (let i = 0; i < numeros.length; i++) {
    let n = parseInt(numeros[i]);
    if (n > 0) {
      alert(n + " es positivo");
    } else if (n < 0) {
      alert(n + " es negativo");
    } else {
      alert(n + " es neutro");
    }
  }
}

function ejercicioC2() {
  let entrada = prompt("Ingrese cantidades de pedidos separadas por coma:");
  let pedidos = entrada.split(",");
  for (let i = 0; i < pedidos.length; i++) {
    let cant = parseInt(pedidos[i]);
    let precio;
    if (cant >= 1000) precio = 0.85;
    else precio = 0.90;
    let total = cant * precio;
    alert("Pedido " + (i+1) + ": $" + total.toFixed(2));
  }
}

function ejercicioC3() {
  let entrada = prompt("Ingrese precios de trajes separados por coma:");
  let trajes = entrada.split(",");
  for (let i = 0; i < trajes.length; i++) {
    let precio = parseFloat(trajes[i]);
    let descuento;
    if (precio > 2500) descuento = 0.15;
    else descuento = 0.08;
    let final = precio - (precio * descuento);
    alert("Traje " + (i+1) + ": $" + final.toFixed(2));
  }
}

function ejercicioC4() {
  let n = parseInt(prompt("Ingrese número de viajes:"));
  for (let i = 1; i <= n; i++) {
    let tipo = prompt("Viaje " + i + " – tipo de autobús (A/B/C):").toUpperCase();
    let km = parseFloat(prompt("Distancia en km:"));
    let personas = parseInt(prompt("Cantidad de personas:"));
    if (personas < 20) personas = 20;

    let tarifa;
    if (tipo === "A") tarifa = 2.0;
    else if (tipo === "B") tarifa = 2.5;
    else tarifa = 3.0;

    let total = tarifa * km * personas;
    alert("Viaje " + i + ": Total $" + total.toFixed(2) + " – Por persona $" + (total/personas).toFixed(2));
  }
}

function ejercicioC5() {
  let entrada = prompt("Ingrese números de citas separados por coma:");
  let citas = entrada.split(",");
  let acumulado = 0;
  for (let i = 0; i < citas.length; i++) {
    let cita = parseInt(citas[i]);
    let costo;
    if (cita >= 1 && cita <= 3) costo = 200;
    else if (cita <= 5) costo = 150;
    else if (cita <= 8) costo = 100;
    else costo = 50;
    acumulado += costo;
    alert("Cita " + cita + ": $" + costo + " – Acumulado $" + acumulado);
  }
}

function ejercicioC6() {
  let n = parseInt(prompt("Ingrese número de artículos:"));
  for (let i = 1; i <= n; i++) {
    let clave = parseInt(prompt("Artículo " + i + " – clave (1–6):"));
    let mp = parseFloat(prompt("Costo materia prima:"));
    let manoObra;
    let gastos;
    if (clave === 1 || clave === 2) {
      manoObra = mp * 0.8;
      gastos = mp * 0.28;
    } else if (clave === 3 || clave === 4) {
      manoObra = mp * 0.75;
      gastos = mp * 0.35;
    } else {
      manoObra = mp * 0.85;
      gastos = mp * 0.30;
    }
    let costo = mp + manoObra + gastos;
    let venta = costo * 1.45;
    alert("Artículo " + i + ": Precio de venta $" + venta.toFixed(2));
  }
}

function ejercicioC7() {
  let n = parseInt(prompt("Ingrese número de clientes:"));
  for (let i = 1; i <= n; i++) {
    let tipo = parseInt(prompt("Cliente " + i + " – tipo de tarjeta:"));
    let credito = parseFloat(prompt("Crédito actual:"));
    let aumento;
    if (tipo === 1) aumento = 0.25;
    else if (tipo === 2) aumento = 0.35;
    else if (tipo === 3) aumento = 0.40;
    else aumento = 0.50;
    let nuevo = credito * (1 + aumento);
    alert("Cliente " + i + ": Nuevo crédito $" + nuevo.toFixed(2));
  }
}

function ejercicioC8() {
  let n = parseInt(prompt("Ingrese número de paquetes:"));
  for (let i = 1; i <= n; i++) {
    let peso = parseFloat(prompt("Paquete " + i + " – peso en kg:"));
    let zona = prompt("Zona (América, Europa, Asia, África):");
    if (peso > 5) {
      alert("Paquete " + i + ": Error, excede 5kg");
    } else {
      let tarifa;
      if (zona === "Europa") tarifa = 60;
      else if (zona === "América") tarifa = 40;
      else if (zona === "Asia") tarifa = 70;
      else if (zona === "África") tarifa = 50;
      else tarifa = 0;
      let total = peso * tarifa;
      alert("Paquete " + i + ": Costo $" + total.toFixed(2));
    }
  }
}

function ejercicioC9() {
  let entrada = prompt("Ingrese edades separadas por coma:");
  let edades = entrada.split(",");
  for (let i = 0; i < edades.length; i++) {
    let e = parseInt(edades[i]);
    let cat;
    if (e >= 1 && e <= 3) cat = "Infante";
    else if (e <= 13) cat = "Niño";
    else if (e <= 17) cat = "Adolescente";
    else if (e <= 35) cat = "Joven";
    else if (e <= 64) cat = "Adulto";
    else cat = "Adulto mayor";
    alert(e + " → " + cat);
  }
}

function ejercicioC10() {
  let entrada = prompt("Ingrese números (1–7) separados por coma:");
  let nums = entrada.split(",");
  let dias = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  for (let i = 0; i < nums.length; i++) {
    let n = parseInt(nums[i]);
    if (n >= 1 && n <= 7) {
      alert(n + " → " + dias[n]);
    } else {
      alert(n + " → Número inválido");
    }
  }
}