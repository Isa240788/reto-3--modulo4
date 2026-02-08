'use strict';

const btnIniciar = document.getElementById("btnIniciar");
const btnReiniciar = document.getElementById("btnReiniciar");
const resultado = document.getElementById("resultado");

btnIniciar.addEventListener("click", iniciarPrograma);
btnReiniciar.addEventListener("click", reiniciarPrograma);

async function iniciarPrograma() {
    resultado.innerHTML = "";
    btnIniciar.disabled = true;
    btnReiniciar.disabled = true;

    let nombres;
    let nombreValido = false;
    let cadena;

    while (!nombreValido) {
        const { value } = await Swal.fire({
            title: "Ingrese tres nombres",
            text: "Separados por coma (Ej: María,Pedro,Rodrigo)",
            input: "text",
            showCancelButton: true,
            confirmButtonText: "Validar",
            inputValidator: v => {
                if (!v) return "Debe ingresar los nombres";
            }
        });

        if (!value) {
            btnIniciar.disabled = false;
            return;
        }

        cadena = value;
        nombres = cadena.split(",");

        if (nombres.length !== 3) {
            await Swal.fire("Error", "Debe ingresar exactamente 3 nombres", "error");
            continue;
        }

        nombreValido = true;

        for (let nombre of nombres) {
            nombre = nombre.trim();
            if (nombre === "") {
                nombreValido = false;
                break;
            }

            for (let c of nombre) {
                if (c >= "0" && c <= "9") {
                    nombreValido = false;
                    break;
                }
            }
        }

        if (!nombreValido) {
            await Swal.fire("Error", "Los nombres no pueden contener números ni estar vacíos", "error");
        }
    }

    mostrarResultados(cadena);
    btnReiniciar.disabled = false;
}

function mostrarResultados(cadena) {
    const caracteres = cadena.split("");

    let letrasHTML = "<h3>Posición de cada carácter:</h3>";
    let comasHTML = "<h3>Posición de las comas:</h3>";

    caracteres.forEach((c, i) => {
        letrasHTML += `Posición ${i}: ${c}<br>`;
        if (c === ",") {
            comasHTML += `Coma en posición ${i}<br>`;
        }
    });

    resultado.innerHTML = letrasHTML + "<br>" + comasHTML;
}

function reiniciarPrograma() {
    resultado.innerHTML = "";
    btnIniciar.disabled = false;
    btnReiniciar.disabled = true;

    Swal.fire({
        icon: "info",
        title: "Reiniciado",
        text: "El programa está listo para comenzar nuevamente"
    });
}
