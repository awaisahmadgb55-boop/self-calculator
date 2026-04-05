function calculate(){
    var input_box = document.getElementById("display").value
    var ans = eval(input_box)
    document.getElementById("display").value = ans
}



function addToDisplay(num){
    var input_n = document.getElementById("display")
    input_n.value = input_n.value + num
}

function clearDisplay(){
    document.getElementById("display").value = ""
}


function deleteLast(){    
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}
