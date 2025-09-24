let isCap = false;

function displayNumber(txt) {
    const input = document.getElementById('txt');
    if (isCap) {
        input.value += txt.toUpperCase();
    } else {
        input.value += txt.toLowerCase();
    }
}

function backSpace(){
    const input = document.getElementById('txt');
    input.value = input.value.slice(0, -1);
}

function caps(){
    isCap = !isCap;
}
