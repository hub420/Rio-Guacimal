"use strict";

/* =====================================================================
   DATOS HARDCODEADOS DE DONACIONES (sin nube, sin base de datos)

   Para agregar una donación: copia una línea de la plantilla, pégala
   dentro del arreglo `donaciones` (separada por coma) y rellena los datos.

   - nombre:   nombre del donante (entre comillas)
   - deposito: monto del depósito, solo número (ej: 500 o 500.50)
   - obtenido: monto obtenido, solo número
   - fecha:    "DD/MM/AAAA" formato latino (ej: "12/12/2026")
   - destino:  destino de la donación (ej: "Varios", "Pagos dominio website")
   - estado:   "En espera de transferencia"
   - via:      "Efectivo/Cash", "Transferencia/Transfer", "Tarjeta/Card",
               "Global Community Initiative/GCI",
               "Caja de donaciones/Donation Box", o "-" si aún no se sabe
   - gastos:   monto pagado/gastado de esa donación, solo número

   Los totales se calculan solos desde esta lista:
   - Total Pagos = suma de `gastos` de cada donación + pagos sin donación asociada
   - Saldo Disponible = Total Depósitos - Total Pagos (fórmula actual)
   ===================================================================== */

const donaciones = [
  { nombre: "kent Mayer", deposito: 60, obtenido: 60, fecha: "18/12/2026", destino: "Lic. ACG ALANIZ", estado: "Completado", via: "Efectivo", gastos: 60 },
  { nombre: "Mc", deposito: 400, obtenido: 0, fecha: "17/12/2026", destino: "", estado: "En espera de transferencia", via: "Transfer", gastos: 0 },
  { nombre: "Christina Knutson", deposito: 100, obtenido: 0, fecha: "20/11/2026", destino: "", estado: "En espera de transferencia", via: "Transfer", gastos: 0 },
  { nombre: "Jesslyn Jobe", deposito: 75, obtenido: 0, fecha: "12/02/2026", destino: "", estado: "En espera de transferencia", via: "GCI", gastos: 0 },
  { nombre: "K Mo", deposito: 10, obtenido: 0, fecha: "16/12/2026", destino: "", estado: "En espera de transferencia", via: "GCI", gastos: 0 },
  { nombre: "K Mc", deposito: 10, obtenido: 0, fecha: "16/12/2026", destino: "", estado: "En espera de transferencia", via: "GCI", gastos: 0 },
  { nombre: "A3A", deposito: 40, obtenido: 40, fecha: "12/12/2026", destino: "Pagos dominio website", estado: "Completado", via: "Card", gastos: 40 },
  // { nombre: "Ejemplo", deposito: 0, obtenido: 0, fecha: "01/01/2026", destino: "Ejemplo", estado: "Pendiente", via: "-", gastos: 0 },
];

/* Pagos SIN donación asociada (se suman a los `gastos` de arriba para
   Total Pagos). Los pagos ligados a una donación van en su campo `gastos`;
   por ejemplo, el pago del dominio de A3A ya está en su fila (gastos: 40),
   por eso aquí no se repite para no contar doble.

   Para agregar un pago suelto, copia la línea de ejemplo:

   { concepto: "Descripción del pago", monto: 0 }, */
const pagos = [
  // { concepto: "Ejemplo", monto: 0 },
];

/* ---------- CÓDIGO DE VISUALIZACIÓN (no hace falta tocarlo) ---------- */

function escaparHTML(valor) {
  return String(valor ?? "-").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function claseEstado(estado) {
  const e = String(estado || "").trim().toLowerCase();
  if (e === "completado") return "badge badge-completado";
  if (e === "pendiente") return "badge badge-pendiente";
  if (e === "en espera de transferencia") return "badge badge-parcial";
  return "badge";
}

function actualizarPantalla() {
  const cuerpoTabla = document.getElementById("cuerpoTablaDonaciones");

  let sumaDepositos = 0;
  let sumaObtenida = 0;
  let sumaPagos = 0;
  let filas = "";

  donaciones.forEach((d, index) => {
    const deposito = Number(d.deposito) || 0;
    const obtenido = Number(d.obtenido) || 0;
    const gastos = Number(d.gastos) || 0;
    sumaDepositos += deposito;
    sumaObtenida += obtenido;
    sumaPagos += gastos;

    filas += `
      <tr>
        <td>${index + 1}</td>
        <td>${escaparHTML(d.nombre)}</td>
        <td class="verde">$${deposito.toFixed(2)}</td>
        <td>$${obtenido.toFixed(2)}</td>
        <td>${escaparHTML(d.fecha || "-")}</td>
        <td>${escaparHTML(d.destino ?? d.notas ?? "-")}</td>
        <td><span class="${claseEstado(d.estado)}">${escaparHTML(d.estado || "N/A")}</span></td>
        <td>${escaparHTML(d.via || "-")}</td>
      </tr>`;
  });

  pagos.forEach((p) => {
    sumaPagos += Number(p.monto) || 0;
  });

  if (cuerpoTabla) {
    cuerpoTabla.innerHTML = filas ||
      '<tr><td colspan="8" class="empty-state">Sin donaciones registradas aún.</td></tr>';
  }

  const totalDepositos = document.getElementById("totalDepositos");
  const totalObtenido = document.getElementById("totalObtenido");
  const totalPagos = document.getElementById("totalPagos");
  const saldoDisponible = document.getElementById("saldoDisponible");

  if (totalDepositos) totalDepositos.innerText = "$" + sumaDepositos.toFixed(2);
  if (totalObtenido) totalObtenido.innerText = "$" + sumaObtenida.toFixed(2);
  if (totalPagos) totalPagos.innerText = "$" + sumaPagos.toFixed(2);
  if (saldoDisponible) {
    // Fórmula actual: Saldo disponible = Total Depósitos - Total Pagos
    saldoDisponible.innerText = "$" + (sumaDepositos - sumaPagos).toFixed(2);
  }
}

actualizarPantalla();
