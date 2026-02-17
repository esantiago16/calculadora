const numeros = document.getElementsByName("soloNumero");
const operaciones = document.getElementsByName("operacion");
const borrarTodo = document.getElementsByName("full-delete")[0];
const igual = document.getElementsByName("igual")[0];
const resultados = document.getElementById("result");
var opeActual = "";
var opeAnterior = "";
var operacion = undefined

numeros.forEach(function(boton){
    boton.addEventListener("click", function(){
        agregarNumeros(boton.innerText);    
    })
});

operaciones.forEach(function(boton){
    boton.addEventListener("click", function(){
        selecOperacion(boton.innerText);
    })
});     

igual.addEventListener("click", function(){
    calcular(); 
    actualizarDisplay();
});

borrarTodo.addEventListener("click", function(){
    clear(); 
    actualizarDisplay();
});

function punto() {
    if (opeActual === "") {
        opeActual = "0.";
        actualizarDisplay();
        return;
    }
    if (opeActual.includes(".")) return;
    opeActual += ".";
    actualizarDisplay();
}

function selecOperacion(op){
    if(opeActual === "") return;
    if(opeAnterior !== ""){
        calcular();
    }
      operacion = op.toString();
      opeAnterior = opeActual;
      opeActual = "";
}

function calcular(){
    var calculo;
    const anterior = parseFloat(opeAnterior);
    const actual = parseFloat(opeActual);
    if(isNaN(anterior) || isNaN(actual)) return; 
    switch(operacion) {
        case "+":
            calculo = anterior + actual;
            break;
         case "-":
            calculo = anterior - actual;
            break;
         case "X":
            calculo = anterior * actual;
            break;
         case "÷":
            calculo = anterior / actual;
            break;
         case "%":
            calculo = anterior % actual;
            break;      
        default:
            return;
    }    
    opeActual = calculo;
    opeAnterior = "";
    operacion = undefined;        
}

function raiz() {
    if (opeActual === "") return;
    const valor = parseFloat(opeActual);
    if (isNaN(valor) || valor < 0) return;

    opeActual = Math.sqrt(valor).toString();
    actualizarDisplay();
}

function agregarNumeros(num){
    opeActual = opeActual.toString() + num.toString();
    actualizarDisplay();
}

function clear(){
    opeActual = "";
    opeAnterior = "";
    operacion = undefined;
}


function actualizarDisplay(){
    result.value = opeActual;
}

function borrarUno() {
    if (opeActual === "") return;
    opeActual = opeActual.slice(0, -1);
    actualizarDisplay();
}