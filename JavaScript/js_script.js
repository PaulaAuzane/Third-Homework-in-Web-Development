const container = document.getElementById("fizzbuzz-container");

function clearAll() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

function generate() {
    const start = parseInt(document.getElementById("start").value);
    const end   = parseInt(document.getElementById("end").value);
    const fizz  = parseInt(document.getElementById("fizz").value);
    const buzz  = parseInt(document.getElementById("buzz").value);
    const message = document.getElementById("message");
    message.innerText = "";

    if (isNaN(start) || isNaN(end) || isNaN(fizz) || isNaN(buzz)) {
        message.innerText = "Please fill in all four boxes.";
        return;
    }
    if (fizz <= 0 || buzz <= 0) {
        message.innerText = "Fizz and Buzz must be bigger than 0.";
        return;
    }
    if (start > end) {
        message.innerText = "Start must be smaller than End.";
        return;
    }
    if (end - start > 1000) {
        message.innerText = "Please choose a range of 1000 numbers or fewer.";
        return;
    }

        clearAll();
    for (let i = start; i <= end; i++) {
        const div = document.createElement("div");
        div.id = "myid" + i;

        if (i % fizz === 0 && i % buzz === 0) {
            div.innerText = "FizzBuzz";
            div.classList.add("fizzbuzz");
        } else if (i % fizz === 0) {
            div.innerText = "Fizz";
            div.classList.add("fizz");
        } else if (i % buzz === 0) {
            div.innerText = "Buzz";
            div.classList.add("buzz");
        } else {
            div.innerText = i;
            div.classList.add("number");
        }

        container.appendChild(div);
    }
}
document.getElementById("generate").addEventListener("click", generate);
document.getElementById("clear").addEventListener("click", clearAll);

generate();