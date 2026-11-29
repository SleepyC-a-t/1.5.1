function init(){
    document.getElementById("zero").onclick = addNumber;
    document.getElementById("one").onclick = addNumber;
    document.getElementById("two").onclick = addNumber;
    document.getElementById("three").onclick = addNumber;
    document.getElementById("four").onclick = addNumber;
    document.getElementById("five").onclick = addNumber;
    document.getElementById("six").onclick = addNumber;
    document.getElementById("seven").onclick = addNumber;
    document.getElementById("eight").onclick = addNumber;
    document.getElementById("nine").onclick = addNumber;
    document.getElementById("remove").onclick = removeLastChild;
    document.getElementById("clear").onclick = removeAllChild;
    document.getElementById("rootof").onclick = addNumber;
    document.getElementById("divided").onclick = addNumber;
    document.getElementById("pi").onclick = addNumber;
    document.getElementById("multi").onclick = addNumber;
    document.getElementById("powerof").onclick = addNumber;
    document.getElementById("minus").onclick = addNumber;
    document.getElementById("parenthesisleft").onclick = addNumber;
    document.getElementById("parenthesisright").onclick = addNumber;
    document.getElementById("dot").onclick = addNumber;
    document.getElementById("equal").onclick = calcSum;
    document.getElementById("addition").onclick = addNumber;
}

function addNumber(event){
    let value = event.currentTarget.textContent;

    let displayCalc = document.getElementById("answer");
    let newElement = document.createElement("p");
    newElement.textContent = value;

    displayCalc.appendChild(newElement);

    //if(value === "√"){
    //    let newElement = document.createElement("p");
    //    newElement.textContent = "(";

    //    displayCalc.appendChild(newElement);
    //}
};

function removeLastChild(){
    let removee = document.getElementById("answer");
    removee.removeChild(removee.lastChild);
}

function removeAllChild(){
    let removee = document.getElementById("answer");
    removee.replaceChildren();
}

function calcSum(){
    let answer = document.getElementById("answer");
    let history = document.getElementById("history");
    let values = [];
    let expression = "";

    for(let child of answer.children){
        values.push(child.textContent);
    }

    for(let x = 0; x < values.length; x++){
        if(values[x] === "+"){
            expression += "+";
        }

        else if(values[x] === "-"){
            expression += "-";
        }

        else if(values[x] === "×"){
            expression += "*";
        }

        else if(values[x] === "√("){
            expression += "Math.sqrt"
            expression += "("
        }

        else if(values[x] === "÷"){
            expression += "/"
        }

        else if(values[x] === "^"){
            expression += "**"
        }

        else if(values[x] === "π"){
            expression += "Math.PI"
        }

        else{
            expression +=values[x];
        }
    }

    //try{
    //    let result = eval(expression);

    //    let newElement = document.createElement("p");
    //    newElement.textContent = "=" + result;

    //    answer.appendChild(newElement);


    //    for(let y = 0; y < values.length; y++){
    //        let newHistory = document.createElement("p");
    //        newHistory.textContent = values[y];
    //        history.appendChild(newHistory);
    //    }

    try{
        let result = eval(expression);

        let newElement = document.createElement("p");
        newElement.textContent = "=" + result;

        answer.appendChild(newElement);
        values.push(newElement.textContent);

        let historyToAdd = "";
        for(let y = 0; y < values.length; y++){
            historyToAdd += values[y];
        }
        let newHistory = document.createElement("p");
        newHistory.textContent = historyToAdd + ",";
        history.appendChild(newHistory);
    }

    
    catch(error){
        console.log("Invalid operation");
        let newElement = document.createElement("p");
        newElement.textContent = " Error"

        answer.appendChild(newElement)
    }
}

window.onload = init;