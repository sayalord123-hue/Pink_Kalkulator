function appendValue(value){
    document.getElementById("output").value += value;

}

function clearDisplay(){
    document.getElementById("output").value = "";
}

function calculate(){
    const display = document.getElementById("output");
    try{
        display.value = eval(display.value);
    }catch{
        display.value = "error";
    }
}

