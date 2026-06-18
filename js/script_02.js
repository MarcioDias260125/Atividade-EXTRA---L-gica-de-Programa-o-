function validar() {

    let codigo = document.getElementById("codigo").value;
    let senha = document.getElementById("senha").value;
    let resultado = document.getElementById("resultado");

    
    if (codigo === "ABCD1234" && senha === "1234") {
        resultado.textContent = "ACESSO PERMITIDO";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "ACESSO NEGADO";
        resultado.style.color = "red";
    }
}