const contenedor = document.getElementById("burbujas_container");

function crearBurbujas() {
    const div = document.createElement("div");
    div.classList.add("burbuja");
    div.style.left = `${Math.random() * 100}vw`;
    const size = Math.random() * 15 + 10;
    div.style.width = `${size}px`;
    div.style.height = `${size}px`;
    div.style.animationName = "moverArriba";
    div.style.animationDuration = `${Math.random() * 3 + 2}s`;
    contenedor.appendChild(div);

    div.addEventListener("animationend", () => {
        div.remove();
    });
}

window.addEventListener("DOMContentLoaded", () => {
    setInterval(crearBurbujas, 300);
});
