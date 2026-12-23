// Get canvas element and its context
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.translate(canvas.width / 2, canvas.height / 2);

let dialog = document.querySelector(".dialogWindow");

let resetBtn    = document.getElementById("reset");
let crtTrBtn    = document.getElementById("create");

// close buttons
let closeX = document.querySelector(".closeWindow");
closeX.addEventListener("click",()=>{
    dialog.close();
});

let closeBtn = document.querySelector("#closeBtn");
closeBtn.addEventListener("click",()=>{
    dialog.close();
});

resetBtn.addEventListener("click", ()=>{
    clearField();
});

crtTrBtn.addEventListener("click", ()=>{
    dialog.showModal();
});

function clearField(){
    ctx.fillStyle = "white";
    ctx.fillRect( -canvas.width/2, -canvas.height/2, canvas.width, canvas.height);
    drawAxis();
}


function drawAxis() {
    // X-axis
    ctx.strokeStyle = 'black'
    ctx.beginPath();
    ctx.moveTo(-canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, 0);
    ctx.stroke();

    for (let x = -canvas.width / 2 + 50; x < canvas.width / 2; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, -5);
        ctx.lineTo(x, 5);
        ctx.stroke();
        if(x == 0)
            continue
        ctx.strokeText(`${x}`, x - 5, 18);
    }

    // Y-axis
    ctx.beginPath();
    ctx.moveTo(0, -canvas.height / 2);
    ctx.lineTo(0, canvas.height / 2);
    ctx.stroke();

    for (let y = -canvas.height / 2 + 50; y < canvas.height / 2; y += 50) {
        ctx.beginPath();
        ctx.moveTo(-5, y);
        ctx.lineTo(5, y);
        ctx.stroke();
        if(y == 0)
            continue
        ctx.strokeText(`${-y}`, 10, y + 5);
    }
}

function calculateHeightPointCoordinates(p1, p2, p3, p4) {
    p3p4 = {x: (p4.y - p3.y), y: -(p4.x - p3.x)};
    perpendicular = {x: -p3p4.y, y: p3p4.x}
    c1 = -(p3p4.x * p3.x + p3p4.y * p3.y); 
    c2 = -(perpendicular.x * p2.x + perpendicular.y * p2.y);

    x = (p3p4.y * c2 - perpendicular.y * c1) / (p3p4.x * perpendicular.y - p3p4.y * perpendicular.x);
    y = (perpendicular.x * c1 - p3p4.x * c2) / (p3p4.x * perpendicular.y - p3p4.y * perpendicular.x);

    return {x: x, y: y};

}


function drawDiagonals(p1, p2, p3, p4, color1, color2) {
    // Draw the first diagonal (from p1 to p3)
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.strokeStyle = color1; // Change color if needed
    ctx.stroke();

    // Draw the second diagonal (from p2 to p4)
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y);
    ctx.lineTo(p4.x, p4.y);
    ctx.strokeStyle = color2; // Change color if needed
    ctx.stroke();
}

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}
// Function to draw parallelogram
function drawParallelogram(p1, p2, p3, color1, color2) {
    // Draw coordinate axis
    ctx.fillStyle = getRandomColor();
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    const p4 = { x: p1.x + (p3.x - p2.x), y: p1.y + (p3.y - p2.y) }; // Fourth vertex of parallelogram
    ctx.lineTo(p4.x, p4.y);
    ctx.closePath();
    ctx.fill();

    // Calculate height
    const heightPoint = calculateHeightPointCoordinates(p1, p2, p3, p4);
    // Draw the height line from p2 to line p3p4
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y);
    ctx.lineTo(heightPoint.x, heightPoint.y);
    ctx.strokeStyle = 'black'; // Change the color of the height line if needed
    ctx.stroke();
    drawDiagonals(p1, p2, p3, p4, color1, color2);

}

// Function to handle form submission
function draw(event) {
    event.preventDefault(); // Prevent form submission

    // Get input values
    const color1 = document.getElementById('color1').value;
    const color2 = document.getElementById('color2').value;
    const x1 = parseInt(document.getElementById('x1').value);
    const y1 = parseInt(document.getElementById('y1').value);
    const x2 = parseInt(document.getElementById('x2').value);
    const y2 = parseInt(document.getElementById('y2').value);
    const x3 = parseInt(document.getElementById('x3').value);
    const y3 = parseInt(document.getElementById('y3').value);

    // Draw parallelogram
    drawParallelogram({ x: x1, y: -y1 }, { x: x2, y: -y2 }, { x: x3, y: -y3 }, color1, color2);
    drawAxis();
    dialog.close();
}

// Event listener for form submission
drawAxis();
document.getElementById('form').addEventListener('submit', draw);
