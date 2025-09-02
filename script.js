let nome = document.getElementById("nome");
let idade = document.getElementById("idade");
let email = document.getElementById("email");
let senha = document.getElementById("senha");
let lembre = document.getElementById("lembre");

function enviar(){
    if(nome.value.length === 0 || idade.value.length === 0 || email.value.length === 0|| senha.value.length === 0){
        alert("[ERRO] Você deixou algum campo vazio")
    }else if(lembre.checked){
        alert("Dados Enviados! Sua senha foi salva nos nosso registros!")
    }else{
        alert("Dados Enviados!")
    }
}

function esqueciSenha(){
    let antigo = prompt("Digite aqui sua senha antiga")
    alert("Iremos verificar, aguarde...")
}

function cadastro(){
    let nome = prompt("Qual seu nome?");
    let idade = prompt("Qual sua idade?");
    let email = prompt("Qual seu email?")
    let senha = prompt("Crie sua senha")
    confirm("Confirma essas informações?");
    alert(` Salvando... Nome: ${nome}, Idade: ${idade}, E-mail: ${email}, Senha: ${senha}`)
}