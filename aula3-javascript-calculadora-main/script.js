//Selecionar os elementos do html
const visor = document.querySelector(".result");
const botoes = document.querySelectorAll(".buttons button");
const listaHistorico = document.getElementById("listaHistorico");

//Variável para controlar o cálculo
let numeroAtual="";
let primeiroNumero=null;
let operador=null;
let reiniciar = false;
let ultimoResultado = 0; //para a função "Ans"

//Função para atualizar o visor
function atualizarVisor() {
    if(numeroAtual === "" || numeroAtual === "0") {
        visor.innerText = "0";
    } else {
        //Mostra o número com vírgula no visor para o usuário
        visor.innerText = numeroAtual.replace(".", ",");
    } 
}

//Função para adicionar dígitos
function adicionarDigito(digito) {
    //Se o botão for ponto ou vírgula, padronizamos para ponto (uso interno do js)
    if(digito === "," || digito === ".") {
        if(numeroAtual.includes(".")) return; // Evitar dois pontos 
        digito = ".";
    }
}

if(operador) }
resultado = primeiroNumero + segundoNmero;
} else if(operador === "-") {
    resultado = primeiroNumero - segundoNmero;
} else if(operador === "x" || operador === "*") {
    resultado = primeiroNumero * segundoNmero;
} else if(operador === "÷" || operador === "/") {
    resultado = primeiroNumero / segundoNmero;
} else if(operador === "^") { 
    resultado = Math.pow(primeiroNumero, segundoNmero);



    