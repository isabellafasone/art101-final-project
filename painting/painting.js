document.getElementById("back-button").addEventListener("click", function () {
    window.location.href = "../index.html";
});

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const color = document.getElementById("color");
const size = document.getElementById("size");
const eraser = document.getElementById("eraser");
let style = "freehand";
let erasing = false;
let drawing = false;
let last = null;
let pointer = null;

function clearCanvas() {
    ctx.globalAlpha = 1;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
clearCanvas();

function setEraser(value) {
    erasing = value;
    eraser.classList.toggle("active", value);
    eraser.setAttribute("aria-pressed", String(value));
}

document.querySelectorAll("[data-style]").forEach(function (button) {
    button.addEventListener("click", function () {
        style = button.dataset.style;
        setEraser(false);
        document.querySelectorAll("[data-style]").forEach(function (item) {
            item.classList.toggle("active", item === button);
            item.setAttribute("aria-pressed", String(item === button));
        });
    });
});
eraser.addEventListener("click", function () { setEraser(!erasing); });
color.addEventListener("input", function () { setEraser(false); });

function draw(event) {
    if (!drawing || event.pointerId !== pointer) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - canvas.clientLeft) * canvas.width / canvas.clientWidth;
    const y = (event.clientY - rect.top - canvas.clientTop) * canvas.height / canvas.clientHeight;
    const brush = Number(size.value);
    ctx.globalAlpha = style === "watercolor" && !erasing ? 0.15 : 1;
    ctx.fillStyle = ctx.strokeStyle = erasing ? "white" : color.value;
    if (style === "pixel" && !erasing) {
        const start = last || { x, y };
        const steps = Math.max(1, Math.ceil(Math.hypot(x - start.x, y - start.y) / (brush / 2)));
        for (let i = 0; i <= steps; i++) {
            const px = start.x + (x - start.x) * i / steps;
            const py = start.y + (y - start.y) * i / steps;
            ctx.fillRect(Math.floor(px / brush) * brush, Math.floor(py / brush) * brush, brush, brush);
        }
    } else if (!last) {
        ctx.beginPath();
        ctx.arc(x, y, brush / 2, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.lineWidth = brush;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(x, y);
        ctx.stroke();
    }
    last = { x, y };
    ctx.globalAlpha = 1;
}
canvas.addEventListener("pointerdown", function (event) {
    if (drawing || event.button !== 0) return;
    drawing = true;
    pointer = event.pointerId;
    last = null;
    canvas.setPointerCapture(pointer);
    draw(event);
});
canvas.addEventListener("pointermove", draw);
function stop(event) {
    if (event.pointerId !== pointer) return;
    drawing = false;
    last = null;
    pointer = null;
}
canvas.addEventListener("pointerup", stop);
canvas.addEventListener("pointercancel", stop);
canvas.addEventListener("lostpointercapture", stop);
document.getElementById("clear").addEventListener("click", clearCanvas);
document.getElementById("save").addEventListener("click", function () {
    const link = document.createElement("a");
    link.download = "my-painting.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});