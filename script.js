
let counter = 0;
const counterValue = document.getElementById("counterValue");

document.getElementById("inc").addEventListener("click", () => {
    counter++;
    counterValue.textContent = counter;
    counterValue.style.color = "green";
});

document.getElementById("dec").addEventListener("click", () => {
    if (counter > 0) {
        counter--;
        counterValue.textContent = counter;
        counterValue.style.color = "red";
    }
});
const box = document.getElementById("box");
const coords = document.getElementById("place");

box.addEventListener("mousemove", e => {
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    coords.textContent = `x: ${x}, y: ${y}`;
});
box.addEventListener("mouseleave", () => {
    coords.textContent = "x: 0, y: 0";
});
document.getElementById("colorInput").addEventListener("input", e => {
    document.body.style.background = e.target.value;
});