window.onload = function () {
    document.getElementById("blend-btn").onclick = blendSurname;
    document.getElementById("apply-style").onclick = applyStyles;
};

function blendSurname() {
    const surname = document.getElementById("surname").value;
    const output = document.getElementById("output");
    const font = document.getElementById("font").value;

    // Clear previous
    output.innerHTML = "";

    let letters = surname.split("");

    // Reverse if selected
    if (document.getElementById("reverse").checked) {
        letters.reverse();
    }

    letters.forEach((letter, index) => {
        let span = document.createElement("span");
        span.textContent = letter;
        span.style.position = "absolute";
        span.style.fontFamily = font;

        if (document.getElementById("random").checked) {
            span.style.left = Math.random() * 300 + "px";
            span.style.top = Math.random() * 100 + "px";
        } else {
            let pos = (index + 1) * 15;
            span.style.left = pos + "px";
            span.style.top = pos + "px";
        }

        output.appendChild(span);
    });
}

// Apply color & font size
function applyStyles() {
    const color = document.getElementById("color").value;
    const size = document.getElementById("font-size").value;

    const letters = document.querySelectorAll("#output span");

    letters.forEach(letter => {
        letter.style.color = color;
        letter.style.fontSize = size + "px";
    });
}