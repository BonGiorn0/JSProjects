// Get canvas element and its context
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.translate(canvas.width / 2, canvas.height / 2);


let dialog = document.querySelector(".dialogWindow");

let resetBtn    = document.getElementById("reset");
let playBtn    = document.querySelector(".play-btn");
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

class AffineTransformMatrix {
    constructor(matrix) {
        this.matrix = matrix || [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1]
        ];
        console.log(this.matrix);
    }

    multiply(otherMatrix) {
        const result = [];
        for (let i = 0; i < 3; i++) {
            result[i] = [];
            for (let j = 0; j < 3; j++) {
                result[i][j] = 0;
                for (let k = 0; k < 3; k++) {
                    result[i][j] += this.matrix[i][k] * otherMatrix.matrix[k][j];
                }
            }
        }
        return new AffineTransformMatrix(result);
    }

    translate(tx, ty) {
        const translationMatrix = new AffineTransformMatrix([
            [1, 0, tx],
            [0, 1, ty],
            [0, 0, 1]
        ]);
        return this.multiply(translationMatrix);
    }

    scale(sx, sy) {
        const scalingMatrix = new AffineTransformMatrix([
            [sx, 0, 0],
            [0, sy, 0],
            [0, 0, 1]
        ]);
        return this.multiply(scalingMatrix);
    }

    rotate(theta) {
        const cosTheta = Math.cos(theta);
        const sinTheta = Math.sin(theta);
        const rotationMatrix = new AffineTransformMatrix([
            [cosTheta, -sinTheta, 0],
            [sinTheta, cosTheta, 0],
            [0, 0, 1]
        ]);
        return this.multiply(rotationMatrix);
    }

    reflect(theta) {
        const cosTheta = Math.cos(2 * theta);
        const sinTheta = Math.sin(2 * theta);
        const reflectionMatrix = new AffineTransformMatrix([
            [cosTheta, sinTheta, 0],
            [sinTheta, -cosTheta, 0],
            [0, 0, 1]
        ]);
        console.log(reflectionMatrix);
        return this.multiply(reflectionMatrix);
    }

    invert() {
        const determinant = this.matrix[0][0] * (this.matrix[1][1] * this.matrix[2][2] - this.matrix[1][2] * this.matrix[2][1]) -
                            this.matrix[0][1] * (this.matrix[1][0] * this.matrix[2][2] - this.matrix[1][2] * this.matrix[2][0]) +
                            this.matrix[0][2] * (this.matrix[1][0] * this.matrix[2][1] - this.matrix[1][1] * this.matrix[2][0]);

        if (determinant === 0) {
            console.error("Matrix is not invertible, determinant is zero.");
            return null;
        }

        const invDet = 1 / determinant;

        const result = [];
        result[0] = [
            (this.matrix[1][1] * this.matrix[2][2] - this.matrix[1][2] * this.matrix[2][1]) * invDet,
            (this.matrix[0][2] * this.matrix[2][1] - this.matrix[0][1] * this.matrix[2][2]) * invDet,
            (this.matrix[0][1] * this.matrix[1][2] - this.matrix[0][2] * this.matrix[1][1]) * invDet
        ];

        result[1] = [
            (this.matrix[1][2] * this.matrix[2][0] - this.matrix[1][0] * this.matrix[2][2]) * invDet,
            (this.matrix[0][0] * this.matrix[2][2] - this.matrix[0][2] * this.matrix[2][0]) * invDet,
            (this.matrix[0][2] * this.matrix[1][0] - this.matrix[0][0] * this.matrix[1][2]) * invDet
        ];

        result[2] = [
            (this.matrix[1][0] * this.matrix[2][1] - this.matrix[1][1] * this.matrix[2][0]) * invDet,
            (this.matrix[0][1] * this.matrix[2][0] - this.matrix[0][0] * this.matrix[2][1]) * invDet,
            (this.matrix[0][0] * this.matrix[1][1] - this.matrix[0][1] * this.matrix[1][0]) * invDet
        ];

        return new AffineTransformMatrix(result);
    }

    // Add more transformation methods as needed

    applyToPoint(point) {
        const homogeneousPoint = [point.x, point.y, 1];
        const result = [];
        for (let i = 0; i < 3; i++) {
            result[i] = 0;
            for (let j = 0; j < 3; j++) {
                result[i] += this.matrix[i][j] * homogeneousPoint[j];
            }
        }
        point.x  = result[0];
        point.y =  result[1];
    }
}

function drawAxis() {
    // X-axis
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, 0);
    ctx.stroke();

    ctx.lineWidth = 0.5;
    for (let x = -canvas.width / 2; x < canvas.width / 2; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, -canvas.height / 2);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    // Y-axis
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -canvas.height / 2);
    ctx.lineTo(0, canvas.height / 2);
    ctx.stroke();

    ctx.lineWidth = 0.5;
    for (let y = -canvas.width / 2; y < canvas.width / 2; y += 50) {
        ctx.beginPath();
        ctx.moveTo(-canvas.width / 2, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
    ctx.lineWidth = 1.5;

}




function drawShape(points, strokeColor, fillColor) {
    if (points.length < 2) {
        console.error('At least two points are required to draw shape.');
        return;
    }
    ctx.strokeStyle = strokeColor;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath(); 
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.stroke();
}

let transPoints = []
let points = [];
let midPoints = [];
let mirrorVector = [];

function drawCircle(x, y, color) {
    const radius = 3;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.closePath();
    ctx.fill();
}
// Function to handle canvas click event
function handleCanvasClick(event) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left - canvas.width / 2 ;
    const mouseY = event.clientY - rect.top - canvas.height / 2 ;
    if(points.length < 3){
        points.push({ x: mouseX, y: mouseY });
        transPoints.push({ x: mouseX, y: mouseY });
    }else if(mirrorVector.length < 2){
        mirrorVector.push({ x: mouseX, y: mouseY });
        if(mirrorVector.length == 2){
            translateVec = calculateHeightPointCoordinates({x: 0, y: 0}, mirrorVector[0], mirrorVector[1]);
            transformArr = [
                /*new AffineTransformMatrix().translate(2 * translateVec.x, 2 * translateVec.y).reflect(
                    Math.PI / 2 - 
                    Math.atan2(mirrorVector[0].x - mirrorVector[1].x, 
                            mirrorVector[0].y - mirrorVector[1].y)),*/
                //new AffineTransformMatrix().translate(2 * translateVec.x, 2 * translateVec.y),
            ]
        }
    }
    console.log("mouse:", mouseX, mouseY);
    redraw();
}

function calculateHeightPointCoordinates(p2, p3, p4) {
    p3p4 = {x: (p4.y - p3.y), y: -(p4.x - p3.x)};
    perpendicular = {x: -p3p4.y, y: p3p4.x}
    c1 = -(p3p4.x * p3.x + p3p4.y * p3.y); 
    c2 = -(perpendicular.x * p2.x + perpendicular.y * p2.y);

    x = (p3p4.y * c2 - perpendicular.y * c1) / (p3p4.x * perpendicular.y - p3p4.y * perpendicular.x);
    y = (perpendicular.x * c1 - p3p4.x * c2) / (p3p4.x * perpendicular.y - p3p4.y * perpendicular.x);

    return {x: x, y: y};

}

function lerp(a, b, t) {
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    return {x: x, y: y};
}

function redraw(){
    ctx.fillStyle = 'white';
    ctx.fillRect( -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
    drawAxis();
    points.forEach(point => {
        drawCircle(point.x, point.y, 'black');
    });
    
    midPoints.forEach(point => {
        drawCircle(point.x, point.y, 'black');
    });
    transPoints.forEach(point => {
        drawCircle(point.x, point.y, 'black');
    });
    mirrorVector.forEach(point => {
        drawCircle(point.x, point.y, 'black');
    });
    drawShape(mirrorVector, 'rgb(128,0,128,1)', 'rgb(0,200,200,1)');
    drawShape(points, 'black', 'rgb(0,0,255,0.5)');
    drawShape(midPoints, 'black', 'rgb(0,255,0,0.5)');
    drawShape(transPoints, 'black', 'rgb(255,0,0,0.5)');
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function playAnimation(shapeA, shapeB){
    for (let t = 0; t <= 1; t += 0.01) {
        for (let i = 0; i < shapeA.length; i++) {
            midPoints[i] = lerp(shapeA[i], shapeB[i], t);
        }
        redraw();
        await sleep(15);
    }
    for (let i = 0; i < shapeA.length; i++) {
        midPoints[i] = lerp(shapeA[i], shapeB[i], 1);
    }
    redraw();
    
}

let translateVec = {x: 0, y: 0};
let transformArr = [];
async function fullAnimation(){
    let prev = [...points];
    let reflect = new AffineTransformMatrix().
    translate(2 * translateVec.x, 2 * translateVec.y).
    reflect(Math.PI / 2 - 
            Math.atan2(mirrorVector[0].x - mirrorVector[1].x, 
                    mirrorVector[0].y - mirrorVector[1].y));
    transPoints.forEach(point => {
       reflect.applyToPoint(point); 
    });
    await playAnimation(prev, transPoints);
    prev = [...transPoints];
    let centroid = 
        {x: 0.3333 * (transPoints[0].x + transPoints[1].x + transPoints[2].x), 
         y: 0.3333* (transPoints[0].y + transPoints[1].y + transPoints[2].y)};
    let scale = new AffineTransformMatrix().scale(0.5, 0.5).translate(centroid.x, centroid.y);
    transPoints.forEach(point => {
       scale.applyToPoint(point); 
    });
    await playAnimation(prev, transPoints);
    prev = [...transPoints];
}

drawAxis();

canvas.addEventListener('click', handleCanvasClick)
playBtn.addEventListener('click', async (event) => {await fullAnimation()});

