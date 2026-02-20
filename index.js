console.log("working . . .");
const view = canvas.getContext("2d");
let step = canvas.height / 10;

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;


function drawGrid() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    view.translate(canvas.width / 2, canvas.height / 2);
    view.scale(1, -1);
    const max = 8;
    const top = canvas.height / 2;
    const bottom = -top;
    const left = -canvas.width / 2;
    const right = -left;
    step = canvas.height / 10;
    view.beginPath();
    for (let x = 0; x < max; x++) {
        view.moveTo(x * step, top);
        view.lineTo(x * step, bottom);
        view.moveTo(-x * step, top);
        view.lineTo(-x * step, bottom);
    }
    for (let y = 0; y < max; y++) {
        view.moveTo(left, y * step);
        view.lineTo(right, y * step);
        view.moveTo(left, -y * step);
        view.lineTo(right, -y * step);
    }
    view.stroke();
}

function drawPoint(p) {
    view.beginPath();
    view.arc(p.x * step, p.y * step, 8, 0, Math.PI * 2);
    view.fill();
    view.stroke();
}

const points = [];

points.push({ x: 0, y: 0 });
points.push({ x: 1, y: 1 });
points.push({ x: -1, y: -1 });
points.push({ x: -1, y: 1 });
points.push({ x: 1, y: -1 });

points.push({ x: 2, y: 2 });
points.push({ x: 0, y: 2 });
points.push({ x: -2, y: 2 });
points.push({ x: 2, y: -2 });
points.push({ x: 0, y: -2 });
points.push({ x: -2, y: -2 });

const matrix = { a: 1, b: 0, c: 0, d: 1, scale: 1, shear: 0, rotate: 0 };

function mul(m, p) {
    return { x: m.a * p.x + m.b * p.y, y: m.c * p.x + m.d * p.y };
}

function rotate(a) {
    matrix.a = Math.cos(a);
    matrix.b = -Math.sin(a);
    matrix.c = Math.sin(a);
    matrix.d = Math.cos(a);
}
//#region gui
const gui = new dat.GUI();
const folder = gui.addFolder("Matrix");
folder.add(matrix, "a", -2, 2, 0.2).listen();
folder.add(matrix, "b", -2, 2, 0.2).listen();
folder.add(matrix, "c", -2, 2, 0.2).listen();
folder.add(matrix, "d", -2, 2, 0.2).listen();
folder.add(matrix, "scale", -2, 2, 0.2).onChange(v => {matrix.a = matrix.d = v; });
folder.add(matrix, "shear", -2, 2, 0.2).onChange(v => {matrix.b =-v; matrix.c = v });
folder.add(matrix, "rotate", -6, 6.28, 0.2).onChange(rotate);
folder.open();
//#endregion

function animate() {
    view.clearRect(-canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
    drawGrid();
    for (const p of points) {
        const np = mul(matrix, p);
        drawPoint(np);
    }

    requestAnimationFrame(animate);
}
animate();