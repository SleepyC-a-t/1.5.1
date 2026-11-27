function init(){
    document.getElementById("showContent").onclick = showHideTextAlt;
}

function showHideTextAlt(){
    let hiddenContent = document.getElementById("hiddenContent");
    hiddenContent.hidden = !hiddenContent.hidden;
}

window.onload = init;