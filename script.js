$(document).ready(function () {

    $("#formulario").submit(function (evento) {
        evento.preventDefault();

        let nombre = $("#nombre").val().trim();
        let apellido = $("#apellido").val().trim();
        let dni = $("#dni").val().trim();
        let correo = $("#correo").val().trim();

        let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        let soloNumeros = /^[0-9]+$/;

        if (nombre === "" || apellido === "" || dni === "" || correo === "") {
            $("#mensaje").text("Debe completar todos los campos.");
            $("#mensaje").css("color", "red");
            return;
        }

        if (!soloLetras.test(nombre)) {
            $("#mensaje").text("El nombre debe contener solo letras.");
            $("#mensaje").css("color", "red");
            return;
        }

        if (!soloLetras.test(apellido)) {
            $("#mensaje").text("El apellido debe contener solo letras.");
            $("#mensaje").css("color", "red");
            return;
        }

        if (!soloNumeros.test(dni)) {
            $("#mensaje").text("El DNI debe contener solo números.");
            $("#mensaje").css("color", "red");
            return;
        }

        let nuevaFila = `
            <tr>
                <td>${nombre}</td>
                <td>${apellido}</td>
                <td>${dni}</td>
                <td>${correo}</td>
            </tr>
        `;

        $("#tablaDatos").append(nuevaFila);

        $("#mensaje").text("Datos cargados correctamente.");
        $("#mensaje").css("color", "green");

        $("#formulario")[0].reset();
    });

});