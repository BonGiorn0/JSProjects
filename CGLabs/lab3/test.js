// Get canvas element and its context
const canvas = document.getElementById('canvas');
const mandelbrotCanvas = document.getElementById('canvas2');
const ctx = canvas.getContext('2d');
const ctx2 = mandelbrotCanvas.getContext('2d');

let dialog = document.querySelector(".dialogWindow");

let DragonIt = document.querySelector(".DragonIt");

let resolutionInput = document.querySelector(".resolutionInput");

let seedReal = document.querySelector(".SeedReal");

let seedImaginary = document.querySelector(".SeedImaginary");

let resetBtn    = document.getElementById("reset");
let saveBtn    = document.getElementById("save");

let dragonBtn = document.querySelector(".dragon-btn");
let juliaBtn = document.querySelector(".julia-btn");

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

function clear(){
    ctx.fillStyle = 'white';
    ctx.fillRect( 0, 0, canvas.width, canvas.height);
    drawAxis();

}

const width = canvas.width;
const height = canvas.height;
const maxIterations = 300;
let scale = 4; // Initial scale factor
let centerX = 0; // Initial center X coordinate
let centerY = 0; // Initial center Y coordinate
let resolution = 2; // Initial center Y coordinate

function calculateAtraction(z, c) {
    let n = 0;
    for (;n < maxIterations;n++) {
        const tempReal = z.real * z.real - z.imaginary * z.imaginary + c.real;
        const tempImaginary = 2 * z.real * z.imaginary + c.imaginary;
        z.real = tempReal;
        z.imaginary = tempImaginary;
        if (z.real * z.real + z.imaginary * z.imaginary > 4) {
            return n;
        }
        //n++;
    }
    return maxIterations;
}
/*const colorPalette = [
    '#000000', // Black (for points within the Mandelbrot set)
    '#1100FF', '#2200EE', '#3300DD', '#4400CC', '#5500BB', '#6600AA', // Blue shades
    '#770099', '#880088', '#990077', '#AA0066', '#BB0055', '#CC0044', // Purple shades
    '#DD0033', '#EE0022', '#FF0011', // Red shades
    '#FF0000' // Bright red (for points outside the Mandelbrot set)
];*/

const colorPalette = [
    '#FF0000', 
    '#DD0033', '#EE0022', '#FF0011', // Red shades
    '#770099', '#880088', '#990077', '#AA0066', '#BB0055', '#CC0044', // Purple shades
    '#1100FF', '#2200EE', '#3300DD', '#4400CC', '#5500BB', '#6600AA', // Blue shades
    '#000000'
];

let seed = { real: -0.8, imaginary: 0.156 }; // Seed complex number for Julia set
function drawFractal() {
    for (let x = 0; x < width; x += resolution) {
        for (let y = 0; y < height; y += resolution) {
            const c = {
                real: (x - width / 2 + centerX) * scale / width,
                imaginary: (y - height / 2 + centerY) * scale / width
            };
            const iterations = calculateAtraction(c, seed);
            //const iterations = calculateAtraction({real: 0, imaginary: 0}, c);
            const brightness = iterations === maxIterations ? 0 : 255 - iterations * 255 / maxIterations;
            //const index = Math.floor(iterations / maxIterations * (colorPalette.length - 1));
            //ctx.fillStyle = colorPalette[index];
            ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
            ctx.fillRect(x, y, resolution, resolution);
        }
    }
}
function drawMandelbrot() {
    for (let x = 0; x < width; x += 1) {
        for (let y = 0; y < height; y += 1) {
            const c = {
                real: (x - width / 2 + centerX - 200) * 2.7 / width,
                imaginary: (y - height / 2 + centerY) * 2.7 / width
            };
            //const iterations = calculateAtraction(c, seed);
            const iterations = calculateAtraction({real: 0, imaginary: 0}, c);
            const brightness = iterations === maxIterations ? 0 : 255 - iterations * 255 / maxIterations;
            //const index = Math.floor(iterations / maxIterations * (colorPalette.length - 1));
            //ctx.fillStyle = colorPalette[index];
            ctx2.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
            ctx2.fillRect(x, y, 1, 1);
        }
    }
}
let x1 = 200, y1 = canvas.height / 2 + 50;
let x2 = canvas.width  - 200, y2 = canvas.height / 2 + 50;
let Depth = 0;

function drawDragon(x1,y1,x2,y2,k){
    let tx, ty;
    if (k === 0) {
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        return
    }
    tx = (x1 + x2) / 2 + (y2 - y1) / 2;
    ty = (y1 + y2) / 2 - (x2 - x1) / 2;
    drawDragon(x2, y2, tx, ty, k - 1);
    drawDragon(x1, y1, tx, ty, k - 1);
}

//drawDragon(x1,y1,x2,y2,Depth);
//ctx.stroke();
  //drawDragon(iterations);
  //ctx.stroke();
// Start drawing the Harter-Dragon fractal
function handleMouseScroll(event) {
    const delta = Math.sign(event.deltaY);
    if (delta > 0) {
        scale *= 1.1; // Increase scale factor by 10%
        centerX += centerX * -0.05;
        centerY += centerY * -0.05;
    } else if (delta < 0) {
        scale /= 1.1; // Decrease scale factor by 10%
        centerX += centerX * 0.1;
        centerY += centerY * 0.1;
    }
    drawFractal();
}

function handleMouseDown(event) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const width = canvas.width;
    const height = canvas.height;
    const newX = (mouseX - width / 2 + centerX);
    const newY = (mouseY - height / 2 + centerY);
    centerX = newX;
    centerY = newY;
    drawFractal();
}

function handleMouseDownSeed(event) {
    const rect = mandelbrotCanvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const width = canvas.width;
    const height = canvas.height;
    seed = {
        real: (mouseX - width / 2 + 0 - 200) * 2.7 / width,
        imaginary: (mouseY - height / 2 + 0) * 2.7 / width
    }
    seedReal.value = seed.real;
    seedImaginary.value = seed.imaginary;
    drawFractal();
}

canvas.addEventListener('wheel', handleMouseScroll);
canvas.addEventListener('mousedown', handleMouseDown);
mandelbrotCanvas.addEventListener('mousedown', handleMouseDownSeed);

DragonIt.value = 0;
DragonIt.addEventListener('input', 
        ()=>{Depth = parseInt(DragonIt.value);
            console.log(Depth);
            clear();
            drawDragon(x1, y1, x2, y2, Depth);
            ctx.lineWidth = 2.5;
            ctx.stroke();
        })
resolutionInput.addEventListener('input', 
        ()=>{resolution = parseInt(resolutionInput.value);
            drawFractal();
        })
seedReal.value = seed.real;
seedReal.addEventListener('input', 
        ()=>{seed = {real: parseFloat(seedReal.value), imaginary: seed.imaginary};
            drawFractal();
        })
seedImaginary.value = seed.imaginary;
seedImaginary.addEventListener('input', 
        ()=>{seed = {real: seed.real , imaginary: parseFloat(seedImaginary.value)};
            drawFractal();
        })
// Variable to store the index of the dragged point
drawFractal();
drawMandelbrot();


saveBtn.addEventListener("click", ()=>{
    var image = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");  // here is the most important part because if you dont replace you will get a DOM 18 exception.
    window.location.href=image; // it will save locally
});

dragonBtn.addEventListener("click", ()=>{
    clear();
    drawDragon(x1, y1, x2, y2, Depth);
    ctx.lineWidth = 2.5;
    ctx.stroke();
});

juliaBtn.addEventListener("click", ()=>{
    drawFractal();
});



//drawAxis();
//document.getElementById('form').addEventListener('submit', draw);
//canvas.addEventListener('mousedown', handleCanvasClick)
