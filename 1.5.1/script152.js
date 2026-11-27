function init(){
    document.getElementById("addElement").onclick = listAddElement;
    document.getElementById("removeElement").onclick = listRemoveElement;
    document.getElementById("changingList").onclick = changeColor;
}

function listAddElement(){
    let listi = document.getElementById("changingList");
    let textAdd = document.getElementById("textAdd");
    
    let newElement = document.createElement("li");
    newElement.textContent = textAdd.value;

    listi.appendChild(newElement);
}

function listRemoveElement(){
    let listi = document.getElementById("changingList");
    listi.lastElementChild.remove();
}

function changeColor(event){
    let li = event.target;
    li.style.color = "gray"
    
}

window.onload = init;