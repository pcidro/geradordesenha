const comprimento = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const simbolos = document.getElementById("symbols");
const botaogerar = document.getElementById("generate");
const botaocopiar = document.getElementById("copy");
const senhagerar = document.getElementById("password");

// Adcionando event listener ao botão type range
comprimento.addEventListener("input", () => {
  lengthValue.innerText = comprimento.value;
});

botaocopiar.addEventListener("click", () => {
  const senha = senhagerar.value;
  if (!senha) {
    alert("Nada para copiar!");
    return;
  }
  navigator.clipboard
    .writeText(senha)
    .then(() => alert("Senha copiada!"))
    .catch(alert("Erro ao copiar senha"));
});

// Função que de fato irá gerar a senha
botaogerar.addEventListener("click", gerarSenha);

function gerarSenha() {
  let caracteres = "";
  let senha = "";

  // Pegando os caracteres
  const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";

  const simbolosStr = "$#@%&";

  const numeros = "0123456789";

  // Se checkado no html = adcionar a variavel pra usar depois

  if (uppercase.checked) {
    caracteres += letrasMaiusculas;
  }

  if (lowercase.checked) {
    caracteres += letrasMinusculas;
  }

  if (simbolos.checked) {
    caracteres += simbolosStr;
  }

  if (numbers.checked) {
    caracteres += numeros;
  }

  if (
    !numbers.checked &&
    !simbolos.checked &&
    !lowercase.checked &&
    !uppercase.checked
  ) {
    alert("Selecione ao menos uma configuração de segurança");
  }

  // Faz um loop de 0 até o comprimento estipulado pelo usuario no programa

  for (let i = 0; i < comprimento.value; i++) {
    const ramdomSenha = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[ramdomSenha];
  }
  senhagerar.value = senha;
  // Gera um numero aleatorio(math.ramdom, arrendonda pra baixo com math.floor, multiplica por caracteres.length pra obter um número aleatorio, que será o caracter aleatorio)
  //  senha += caracteres[ramdomSenha] armazena esse número aleatori(o caracter aleatorio) na variavel senha, que depois usamos pra exibir na tela com o senha gerar
}
