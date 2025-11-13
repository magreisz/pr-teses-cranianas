function fdata() {
    dayName = new Array("domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado")
    monName = new Array("janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro")
    now = new Date

    const hoje = "Hoje é " + dayName[now.getDay()] + ", " + now.getDate() + " de " + monName[now.getMonth()] + " de " + now.getFullYear() + "."
    document.getElementById("data").innerHTML = " " + hoje;     
}

 
function fhora() {
    today = new Date();
    h = today.getHours();
    m = today.getMinutes();
    s = today.getSeconds();

    console.log("Hora Certa: ", h + ":" + m + ":" + s);
    horaFormat = h + ":" + m + ":" + s

    document.getElementById('hora').innerHTML = "Hora Certa: " + horaFormat;
}

function load_autor() {
    console.log("Chamando autor...");
}


function formatar(mascara, documento) {
    console.log(documento);
    var i = documento.value.length;
    var saida = mascara.substring(0, 1);
    var texto = mascara.substring(i)

    if (texto.substring(0, 1) != saida) {
        documento.value += texto.substring(0, 1);
    }

}


function ChangeColorFocus(obj, evt) {
    if (evt.type == "focus") {
        obj.style.borderColor = "#FF4D00";
        obj.style.backgroundColor = "yellow";
    }
    else if (evt.type == "blur") {
        obj.style.borderColor = "#0a719c";
        obj.style.backgroundColor = "white";

    }
}
 
function detectaTeclado(event, id) {
    var tecla = event.key;
    var identificador = event.id
 
    if (tecla == "a")
        console.log("Você apertou 'a'" + "\n" + "Identificador: " + identificador);
    if (tecla == "e")
        console.log("Você apertou 'e'");
    if (tecla == "i")
        console.log("Você apertou 'i'");
    if (tecla == "o")
        console.log("Você apertou 'o'");
    if (tecla == "u")
        console.log("Você apertou 'u'");
    if (tecla == "/")
        console.log("Você apertou BARRA DE PESQUISA");
}