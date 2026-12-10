document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("form-contato");
    var alerta = document.getElementById("alerta-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (!form.checkValidity()) {
            if (alerta) {
                alerta.className = "alert alert-danger mt-3";
                alerta.textContent = "Por favor, preencha os campos obrigatórios corretamente.";
                alerta.classList.remove("d-none");
            }
            form.classList.add("was-validated");
            return;
        }

        if (alerta) {
            alerta.className = "alert alert-success mt-3";
            alerta.textContent = "Mensagem enviada com sucesso! (demonstração do site estático)";
            alerta.classList.remove("d-none");
        }

        form.reset();
        form.classList.remove("was-validated");
    });
});
