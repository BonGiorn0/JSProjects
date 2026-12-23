// Get canvas element and its context
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let dialog = document.querySelector(".dialogWindow");

let resetBtn    = document.getElementById("reset");
let casteljauBtn    = document.querySelector(".casteljau-btn");
let bernsteinBtn    = document.querySelector(".bernstein-btn");
let inputT    = document.querySelector(".userT");
let pointsCount    = document.querySelector(".pointsCount");
//let crtTrBtn    = document.getElementById("create");
let polynomContainer = document.querySelector("div.polynoms");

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

/*crtTrBtn.addEventListener("click", ()=>{
    dialog.showModal();
});*/

function clearField(){
    ctx.fillStyle = "white";
    ctx.fillRect( 0, 0, canvas.width, canvas.height);
    points = [];
    drawAxis();
}


function drawAxis() {
    // X-axis
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();

    ctx.lineWidth = 0.5;
    for (let x = 50; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    // Y-axis
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    ctx.lineWidth = 0.5;
    for (let y = 50; y < canvas.height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
    ctx.lineWidth = 1.5;
}


function casteljau(points, t) {
    if (points.length === 1) {
        return points[0];
    }

    const nextLevelPoints = [];
    for (let i = 0; i < points.length - 1; i++) {
        const x = (1 - t) * points[i].x + t * points[i + 1].x;
        const y = (1 - t) * points[i].y + t * points[i + 1].y;
        nextLevelPoints.push({ x, y });
    }
    if(Math.abs(userT - t) <= 0.0000001){
        nextLevelPoints.forEach(point => {
            drawCircle(point.x, point.y, Gradient("#FF000", "#00FF00", (nextLevelPoints.length - 1) / points.length));
        });
        drawLines(nextLevelPoints, Gradient("#FF000", "#00FF00", (nextLevelPoints.length - 1) / points.length ) );
    }


    return casteljau(nextLevelPoints, t);
}

// Function to draw a Bezier curve using Casteljau's algorithm
function drawBezierCurve(points) {
    if (points.length < 2) {
        console.error('At least two points are required to draw a Bezier curve.');
        return;
    }


    let curve = [];
    for (let t = 0; t <= 1; t += 0.01) {
        if(curveMethodFlag)
            curve.push(casteljau(points, t));
        else
            curve.push(bernstein(points, t));
    }

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    curve.forEach(point => {
        ctx.lineTo(point.x, point.y);
    });
    ctx.stroke();

    ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y)
    for (let i = 0; i < count; i++) {
        drawCircle(curve[i].x, curve[i].y, 'blue');
        ctx.font = "8px serif";
        ctx.strokeText(`(${Math.floor(curve[i].x)}, ${Math.floor(curve[i].x)})`, curve[i].x, curve[i].y);
        
    }
}

function drawLines(points, color) {
    if (points.length < 2) {
        console.error('At least two points are required to draw lines.');
        return;
    }
    ctx.strokeStyle = color;
    ctx.setLineDash([5, 5]); // Set the line dash pattern to create dotted lines
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    //ctx.closePath(); // Close the path to create a loop
    ctx.stroke();
    ctx.setLineDash([]); // Set the line dash pattern to create dotted lines
    ctx.strokeStyle = 'black';
}

let points = [];

function drawCircle(x, y, color) {
    const radius = 3;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
}
// Function to handle canvas click event
function handleCanvasClick(event) {
    if(pointClicked)
        return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    points.push({ x: mouseX, y: mouseY });
    console.log("Mouse Click Position:", mouseX, mouseY);
    console.log("Click Positions:", points);


    ctx.clearRect(0, 0, canvas.width, canvas.height);
    points.forEach(point => {
        drawCircle(point.x, point.y, 'black');
    });
    drawAxis();
    drawLines(points, 'black');
    drawBezierCurve(points);
}
// Function to handle form submission
function draw(event) {
    event.preventDefault(); // Prevent form submission

    // Get input values
    const color = document.getElementById('color').value;
    const x1 = parseInt(document.getElementById('x1').value);
    const y1 = parseInt(document.getElementById('y1').value);
    const x2 = parseInt(document.getElementById('x2').value);
    const y2 = parseInt(document.getElementById('y2').value);
    const x3 = parseInt(document.getElementById('x3').value);
    const y3 = parseInt(document.getElementById('y3').value);

    // Draw parallelogram
    drawParallelogram({ x: x1, y: -y1 }, { x: x2, y: -y2 }, { x: x3, y: -y3 }, color);
    drawAxis();
    dialog.close();
}

function Gradient(color1, color2, coefficient) {
    // Convert hexadecimal color strings to RGB arrays
    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);

    // Interpolate between the RGB components of the two colors
    const r = Math.round(interpolate(rgb1.r, rgb2.r, coefficient));
    const g = Math.round(interpolate(rgb1.g, rgb2.g, coefficient));
    const b = Math.round(interpolate(rgb1.b, rgb2.b, coefficient));

    // Convert interpolated RGB values back to hexadecimal color string
    return rgbToHex(r, g, b);
}

// Function to interpolate between two values
function interpolate(value1, value2, coefficient) {
    return value1 + (value2 - value1) * coefficient;
}

// Function to convert hexadecimal color string to RGB array
function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
}

// Function to convert RGB values to hexadecimal color string
function rgbToHex(r, g, b) {
    const componentToHex = (c) => {
        const hex = c.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    };
    return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

function drawGradientRect(x, y, width, height, color1, color2, coefficient) {
    // Create a gradient object
    const gradient = Gradient(color1, color2, coefficient);
    
    // Add color stops to the gradient
    // Set the fill style to the gradient
    ctx.fillStyle = gradient;
    
    // Fill the rectangle with the gradient
    ctx.fillRect(x, y, width, height);
}

function factorial(n){
    let res = 1;
    for (let i = 1; i <= n; i++) {
        res *= i;
    }
    return res;
}

function C(n, i){
    return factorial(n) / (factorial(i) * factorial(n - i));
}

function bernstein(points, t){
    if (points.length === 1) {
        return points[0];
    }
    let res = {x: 0, y: 0};
    let n = points.length - 1;
    if(Math.abs(userT - t) <= 0.0000001)
        polynomContainer.innerHTML = "";
    for (let i = 0; i < points.length; i++) {
        res.x += points[i].x * C(n, i) * t ** i * (1 - t) ** (n - i);
        res.y += points[i].y * C(n, i) * t ** i * (1 - t) ** (n - i);
        let a = C(n, i) * t ** i * (1 - t) ** (n - i);
        if(Math.abs(userT - t) <= 0.0000001){
            //polynomContainer.innerHTML = `<span>P<sub>${i}</sub>b<sub>${n},${i}</sub>(t) = (${res.x}, ${res.y})</span>`;
            polynomContainer.insertAdjacentHTML('afterbegin', `<span>P<sub>${i}</sub>b<sub>${n},${i}</sub>(t) = (${a})</span><br>`);
        }

    }
    //polynomContainer.innerHTML += "sdfdfs";
    console.log(res);
    return res;

}

function redraw(){
    ctx.fillStyle = 'white';
    ctx.fillRect( 0, 0, canvas.width, canvas.height);
    points.forEach(point => {
        drawCircle(point.x, point.y, 'black');
    });
    drawAxis();
    drawLines(points, 'black');
    drawBezierCurve(points);

}

function isPointClicked(mouseX, mouseY) {
    return points.some(point => {
        const distance = Math.sqrt((mouseX - point.x) ** 2 + (mouseY - point.y) ** 2);
        return distance <= 20; // Radius of point
    });
}

// Variable to store the index of the dragged point
let draggedPointIndex = -1;
let pointClicked = false;

// Event listener for mouse down
canvas.addEventListener('mousedown', function(event) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    if (isPointClicked(mouseX, mouseY)) {
        pointClicked = true;
        draggedPointIndex = points.findIndex(point => {
            const distance = Math.sqrt((mouseX - point.x) ** 2 + (mouseY - point.y) ** 2);
            return distance <= 20; // Radius of point
        });
    }
    console.log("ID", draggedPointIndex);
});

// Event listener for mouse move
canvas.addEventListener('mousemove', function(event) {
    if (draggedPointIndex !== -1) {
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        points[draggedPointIndex] = { x: mouseX, y: mouseY };
        redraw();
    }
});

// Event listener for mouse up
canvas.addEventListener('mouseup', function(event) {
    draggedPointIndex = -1;
    pointClicked = false;
});

// Example usage:
const color1 = "#FF0000"; // Red
const color2 = "#0000FF"; // Blue
const coefficient = 0.8; // Coefficient between 0 and 1 for the gradient
let curveMethodFlag = false;
let userT = 0.5;
let count = 0;
//drawGradientRect(50, 50, 200, 100, color1, color2, coefficient);
// Event listener for form submission
drawAxis();
document.getElementById('form').addEventListener('submit', draw);
canvas.addEventListener('mousedown', handleCanvasClick)
bernsteinBtn.addEventListener('click', ()=>{curveMethodFlag = false;
                                            redraw();})
casteljauBtn.addEventListener('click', ()=>{curveMethodFlag = true;
                                            redraw();})
inputT.addEventListener('input', 
        ()=>{userT = Number(inputT.value);
                console.log("userT", userT);
                redraw();
        })
pointsCount.addEventListener('input', 
        ()=>{count = Number(pointsCount.value);
        redraw();})
