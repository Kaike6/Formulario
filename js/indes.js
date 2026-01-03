
const bloco1 = document.getElementById("bloco1")
const bloco2 = document.getElementById("bloco2")
const bloco3 = document.getElementById("bloco3")

const botao1Fechar = document.getElementById("fecha1")
const botao2Fechar = document.getElementById("fecha2")
const botao3Fechar = document.getElementById("fecha3")

botao1Fechar.addEventListener("click", () => {
  bloco1.style.display = "block"
  bloco2.style.display = "none"
  bloco3.style.display = "none"
})

botao2Fechar.addEventListener("click", () => {
  bloco2.style.display = "block"
  bloco1.style.display = "none"
  bloco3.style.display = "none"
})

botao3Fechar.addEventListener("click", () => {
  bloco3.style.display = "block"
  bloco1.style.display = "none"
  bloco2.style.display = "none"
})


// dados de contato
const btn1 = document.getElementById("btn1");
btn1.addEventListener("click", () => {
  const NOME = document.getElementById("nome").value;
  const EMAIL = document.getElementById("email").value;
  const TELEFONE = document.getElementById("tel").value;

  if (NOME === "" || EMAIL === "" || TELEFONE === "") {
    alert("Campos vazios, preencha tudo");
    return;
  }
  if (!EMAIL.includes("@") || !EMAIL.includes(".")) {
    alert("Email inválido");
    return;
  }
  if (TELEFONE.length >=12) {
    alert("Número inválido");
    return;
  }

  alert("parabens "+NOME+" os Contato foram salvo com sucesso!");
});
// DADOS PESSOA
const btn2 = document.getElementById("btn2")
btn2.addEventListener("click", ()=>{
  const CPF = document.getElementById("cpf").value;
  const RG = document.getElementById("rg").value;
  const ENDERECO = document.getElementById("end").value;
  const SEXO = document.getElementById("sex").value;

  if(CPF === "" || RG === "" || ENDERECO === "" || SEXO === "" ){
     alert("Campos vazios, preencha tudo");
    return;
  }
  if (CPF.length >= 12){
    alert("cpf inválido");
    return;
  }
  if (RG.length >= 12){
    alert("rg inválido");
    return;
  }
const sexoValido = ["masculino", "feminino", "MASCULINO", "FEMININO"];

if (!sexoValido.includes(SEXO)) {
    alert("Sexo inválido");
    return
}
 alert("dados pessoais salvo com sucesso");
});

// SENHAS
const btn3 = document.getElementById("btn3")
btn3.addEventListener("click", ()=> {
const SENHA = document.getElementById("senha").value
if(SENHA === ""){
  alert("campo vazio")
  return
  }
  if(SENHA.length >7){
    alert("senha invalida")
    return
  }
  alert('senha salva')
  })

 




