function cadastrar() {
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === "" || senha === ""){
        window.alert("preencha todos os campos!");
        return;
    }

    localStorage.setItem(usuario, senha);
    window.alert("usuario cadastrado!");
}
function entrar() {
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    const senhaSalva = localStorage.getItem(usuario);

    if (senhaSalva === null){
        window.alert("usuario ou senha não encontrado")
    } else if (senhaSalva === senha){
        window.alert("login realizado com sucesso")
    } else {
         window.alert("usuario ou senha não encontrado")
    }
}

