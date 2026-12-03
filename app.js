
function obtenerReportes() {
    return JSON.parse(localStorage.getItem("reportesSalon")) || [];
}


const formulario = document.getElementById("formularioReporte");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        let salon = document.getElementById("salon").value;
        let objeto = document.getElementById("objeto").value;
        let problema = document.getElementById("problema").value;
        let descripcion = document.getElementById("descripcion").value;

        let reportes = obtenerReportes();

        let nuevoReporte = {
            salon: salon,
            objeto: objeto,
            problema: problema,
            descripcion: descripcion
        };

        reportes.push(nuevoReporte);

        localStorage.setItem("reportesSalon", JSON.stringify(reportes));

        document.getElementById("mensaje").textContent =
            "¡Reporte guardado correctamente!";

        formulario.reset();
    });
}


const lista = document.getElementById("listaReportes");

if (lista) {
    let reportes = obtenerReportes();

    if (reportes.length === 0) {
        lista.textContent = "Todavía no hay reportes registrados.";
    } else {
        reportes.forEach(function(reporte) {
            let tarjeta = document.createElement("div");
            tarjeta.className = "reporte";

            let salon = document.createElement("p");
            salon.textContent = "Salón o grupo: " + reporte.salon;

            let objeto = document.createElement("p");
            objeto.textContent = "Objeto: " + reporte.objeto;

            let problema = document.createElement("p");
            problema.textContent = "Problema: " + reporte.problema;

            let descripcion = document.createElement("p");
            descripcion.textContent = "Descripción: " + reporte.descripcion;

            tarjeta.appendChild(salon);
            tarjeta.appendChild(objeto);
            tarjeta.appendChild(problema);
            tarjeta.appendChild(descripcion);

            lista.appendChild(tarjeta);
        });
    }
}
