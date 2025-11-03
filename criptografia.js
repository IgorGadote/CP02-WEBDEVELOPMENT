// Criptografia Clássica em JavaScript

// PARTE 1 - Cifra Atbash

function cifrarAtbash(mensagem) {
let resultado = "";

for (let i = 0; i < mensagem.length; i++) {
    let c = mensagem[i];
    let codigo = mensagem.charCodeAt(i);

    // Letras maiúsculas (A-Z)
    if (codigo >= 65 && codigo <= 90) {
    let novaLetra = String.fromCharCode(90 - (codigo - 65));
    resultado += novaLetra;
    }
    // Letras minúsculas (a-z)
    else if (codigo >= 97 && codigo <= 122) {
    let novaLetra = String.fromCharCode(122 - (codigo - 97));
    resultado += novaLetra;
    }
    // Outros caracteres permanecem
    else {
    resultado += c;
    }
}

return resultado;
}

// PARTE 2 - Cifra de César

function cifrarCesar(mensagem, chave) {
let resultado = "";

for (let i = 0; i < mensagem.length; i++) {
    let c = mensagem[i];
    let codigo = mensagem.charCodeAt(i);

    if (codigo >= 65 && codigo <= 90) {
    let novoCodigo = ((codigo - 65 + chave) % 26 + 26) % 26 + 65;
    resultado += String.fromCharCode(novoCodigo);
    } else if (codigo >= 97 && codigo <= 122) {
    let novoCodigo = ((codigo - 97 + chave) % 26 + 26) % 26 + 97;
    resultado += String.fromCharCode(novoCodigo);
    } else {
    resultado += c;
    }
}

return resultado;
}

// PARTE 3 - Cifra de Vigenère

function cifrarVigenere(mensagem, palavraChave, modo = "codificar") {
let resultado = "";
let chave = palavraChave.toLowerCase();
  let j = 0; // índice da chave

for (let i = 0; i < mensagem.length; i++) {
    let c = mensagem[i];
    let codigo = mensagem.charCodeAt(i);

    // Letra maiúscula
    if (codigo >= 65 && codigo <= 90) {
    let desloc = chave.charCodeAt(j % chave.length) - 97;
    if (modo === "decodificar") desloc = -desloc;
    let novoCodigo = ((codigo - 65 + desloc) % 26 + 26) % 26 + 65;
    resultado += String.fromCharCode(novoCodigo);
    j++;
    }
    // Letra minúscula
    else if (codigo >= 97 && codigo <= 122) {
    let desloc = chave.charCodeAt(j % chave.length) - 97;
    if (modo === "decodificar") desloc = -desloc;
    let novoCodigo = ((codigo - 97 + desloc) % 26 + 26) % 26 + 97;
    resultado += String.fromCharCode(novoCodigo);
    j++;
    }
    // Outros caracteres mantidos
    else {
    resultado += c;
    }
}

return resultado;
}

// PARTE 4 - RSA Didático

function gerarChavesRSA_Didaticas(p, q) {
if (p < 1 || q < 1) return null;

  const N = p * q;
  const phi_N = (p - 1) * (q - 1);

    let E = 3;
    while (E < phi_N) {
    if ((phi_N % E !== 0) && ((p - 1) % E !== 0) && ((q - 1) % E !== 0)) break;
    E++;
}

let D = 1;
while (D < phi_N) {
    if ((D * E) % phi_N === 1) break;
    D++;
}

return {
    publica: { E, N },  // para cifrar
    privada: { D, N }   // para decifrar
};
}

// Cifra com a chave pública (E, N)
function cifrarRSA_Didatico(mensagem, E, N) {
const codigos = [];

for (let i = 0; i < mensagem.length; i++) {
    let x = mensagem.charCodeAt(i);
    let cifrado = BigInt(x) ** BigInt(E) % BigInt(N);
    codigos.push(Number(cifrado));
}

return codigos;
}

// Decifra com a chave privada (D, N)
function decifrarRSA_Didatico(mensagemCifrada, D, N) {
let resultado = "";

for (let i = 0; i < mensagemCifrada.length; i++) {
    let C = BigInt(mensagemCifrada[i]);
    let decifrado = C ** BigInt(D) % BigInt(N);
    resultado += String.fromCharCode(Number(decifrado));
}

return resultado;
}

// 🔍 Teste de Validação Final

console.log("=== TESTES DE VALIDAÇÃO ===");

// Atbash
console.log(cifrarAtbash("OlaMundo")); // Ex: "LozNfmwl"

// César
console.log(cifrarCesar("criptografia", 3)); // Esperado: "fulswrjudild"
console.log(cifrarCesar("fulswrjudild", -3)); // Esperado: "criptografia"

// Vigenère
const chaveV = "CHAVE";
const codificadoV = cifrarVigenere("Enigma!", chaveV, "codificar");
console.log(codificadoV); // Ex: "Gnlxql!"
console.log(cifrarVigenere(codificadoV, chaveV, "decodificar")); // Esperado: "Enigma!"

// RSA
const PRIMO_1 = 17;
const PRIMO_2 = 19;
const CHAVES = gerarChavesRSA_Didaticas(PRIMO_1, PRIMO_2);
const textoOriginal = "OLA";

const cifrado = cifrarRSA_Didatico(textoOriginal, CHAVES.publica.E, CHAVES.publica.N);
console.log("RSA Cifrado:", cifrado);

const decifrado = decifrarRSA_Didatico(cifrado, CHAVES.privada.D, CHAVES.privada.N);
console.log("RSA Decifrado:", decifrado);
