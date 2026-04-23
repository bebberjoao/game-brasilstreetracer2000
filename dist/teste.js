const canvas = document.getElementById("gameCanvas");
const context = canvas.getContext("2d");
// Set canvas size for bigger track
canvas.width = 1200;
canvas.height = 400;
// Load images
const backgroundImage = new Image();
backgroundImage.src = 'src/modelos/cenario.jpg';
const carImage = new Image();
carImage.src = 'src/modelos/OpalaSS.png';
const cars = [
    {
        name: "Dragster",
        x: 60,
        y: 112,
        color: "#3f83f8",
        width: 98,
        height: 32,
        speed: 0,
        maxSpeed: 11,
        acceleration: 0.32,
        braking: 0.18,
        controlUp: "w",
        controlDown: "s",
        distance: 0,
        finished: false,
    },
    {
        name: "Street Racer",
        x: 60,
        y: 228,
        color: "#f04d57",
        width: 96,
        height: 36,
        speed: 0,
        maxSpeed: 8,
        acceleration: 0.22,
        braking: 0.12,
        controlUp: "ArrowUp",
        controlDown: "ArrowDown",
        distance: 0,
        finished: false,
    },
];
const activeKeys = new Set();
const finishLine = canvas.width - 130;
const track = {
    startX: 40,
    endX: finishLine,
    lanes: [112, 228],
};
window.addEventListener("keydown", (event) => {
    activeKeys.add(event.key);
});
window.addEventListener("keyup", (event) => {
    activeKeys.delete(event.key);
});
function drawBackground() {
    // Draw background image
    context.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
    // Draw finish line
    context.strokeStyle = "rgba(255,255,255,0.12)";
    context.setLineDash([16, 16]);
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(track.endX + 50, 68);
    context.lineTo(track.endX + 50, 318);
    context.stroke();
    context.setLineDash([]);
    context.fillStyle = "#fff";
    context.font = "18px Arial";
    context.fillText("Linha de chegada", track.endX + 58, 60);
}
function drawCar(car) {
    // Draw car image
    context.drawImage(carImage, car.x, car.y, car.width, car.height);
    context.fillStyle = "#fff";
    context.font = "14px Arial";
    context.fillText(car.name, car.x + 8, car.y - 8);
}
function drawHUD() {
    context.fillStyle = "rgba(0, 0, 0, 0.65)";
    context.fillRect(16, 16, 308, 112);
    context.fillStyle = "#fff";
    context.font = "16px Arial";
    cars.forEach((car, index) => {
        const label = `${car.name}`;
        const speed = `${car.speed.toFixed(1)} px/frame`;
        const position = `${Math.min(Math.max(0, Math.round(car.x - track.startX)), Math.round(track.endX - track.startX))}/${track.endX - track.startX}`;
        context.fillText(label, 28, 42 + index * 48);
        context.fillText(`Velocidade: ${speed}`, 28, 62 + index * 48);
        context.fillText(`Progresso: ${position}`, 28, 82 + index * 48);
    });
}
function updateCar(car, delta) {
    if (car.finished) {
        car.speed *= 0.96;
        return;
    }
    const accelerating = activeKeys.has(car.controlUp);
    const braking = activeKeys.has(car.controlDown);
    if (accelerating) {
        car.speed = Math.min(car.maxSpeed, car.speed + car.acceleration * delta);
    }
    else if (braking) {
        car.speed = Math.max(-2, car.speed - car.braking * delta);
    }
    else {
        car.speed *= 0.98;
        if (Math.abs(car.speed) < 0.04) {
            car.speed = 0;
        }
    }
    car.x += car.speed * delta;
    car.x = Math.max(track.startX, car.x);
    car.distance = car.x - track.startX;
    if (car.x >= track.endX) {
        car.finished = true;
        car.x = track.endX;
    }
}
function drawInstructions() {
    context.fillStyle = "rgba(255,255,255,0.08)";
    context.fillRect(334, 16, 580, 110);
    context.fillStyle = "#fff";
    context.font = "15px Arial";
    context.fillText("Controles:", 348, 40);
    context.fillText("W: acelerar azul", 348, 62);
    context.fillText("S: frear/reverter azul", 348, 82);
    context.fillText("↑: acelerar vermelho", 500, 62);
    context.fillText("↓: frear/reverter vermelho", 500, 82);
}
function drawFinishText() {
    const finishedCars = cars.filter((car) => car.finished);
    if (finishedCars.length === 0) {
        return;
    }
    const winner = finishedCars[0];
    context.fillStyle = "rgba(0,0,0,0.7)";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#ffd166";
    context.font = "bold 42px Arial";
    context.fillText("Corrida finalizada!", 260, 180);
    context.font = "24px Arial";
    context.fillStyle = "#fff";
    context.fillText(`${winner.name} venceu!`, 320, 220);
}
let imagesLoaded = 0;
function checkImagesLoaded() {
    imagesLoaded++;
    if (imagesLoaded === 2) {
        loop(lastTime);
    }
}
backgroundImage.onload = checkImagesLoaded;
carImage.onload = checkImagesLoaded;
export {};
//# sourceMappingURL=teste.js.map