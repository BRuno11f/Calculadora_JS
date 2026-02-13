
let expressaoMath = "";

function butt_num(valor){
        expressaoMath += valor;
        document.getElementById("resultado").value = expressaoMath;   
}

function butt_calc(){
    try {
        let resultado = math.evaluate(expressaoMath);
        document.getElementById("resultado").value = resultado;
        expressaoMath = resultado.toString();
    } catch (error) {
        document.getElementById("resultado").value = "Erro";
        expressaoMath = "";
    }
}

function delete_calc(){
    let ultimoValor = expressaoMath.slice(0, -1);
    document.getElementById("resultado").value = ultimoValor;
    expressaoMath = ultimoValor;

}

function allClear_calc(){
    document.getElementById("resultado").value = "";
    expressaoMath = "";
}