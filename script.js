const comprimento = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const simbolos = document.getElementById("symbols");
const botaogerar = document.getElementById("generate");
const botaocopiar = document.getElementById("copy");
const senhagerar = document.getElementById("password");

function gerarSenha() {
  let senha = "";
  let caracteres = "";
  const letrasMaisculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const letrasminusculas = "abcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const simbolosstr = "!@#$%&*?";

  if (uppercase.checked) {
    caracteres += letrasMaisculas;
  }

  if (lowercase.checked) {
    caracteres += letrasminusculas;
  }

  if (numbers.checked) {
    caracteres += numeros;
  }

  if (simbolos.checked) {
    caracteres += simbolosstr;
  }

  for (let i = 0; i < comprimento.value; i++) {
    const randomIndex = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[randomIndex];
  }
  senhagerar.value = senha;
}

botaogerar.addEventListener("click", gerarSenha);

botaocopiar.addEventListener("click", () => {
  const senha = senhagerar.value;

  if (!senha) {
    alert("Nada para copiar");
    return;
  }
  botaocopiar.addEventListener("click", () => {
    const senha = senhagerar.value;
    if (!senha) {
      alert("Nada para copiar!");
      return;
    }
    navigator.clipboard
      .writeText(senha)
      .then(() => alert("Senha copiada!"))
      .catch(() => alert("Erro ao copiar a senha."));
  });
});
comprimento.addEventListener("input", () => {
  lengthValue.innerText = comprimento.value;
});
