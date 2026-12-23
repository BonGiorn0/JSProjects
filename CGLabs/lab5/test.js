// Get canvas element and its context
//import * as fs from "fs";

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.translate(canvas.width / 2, canvas.height / 2);


let dialog = document.querySelector(".dialogWindow");

let playBtn    = document.querySelector(".play-btn");
let pauseBtn    = document.querySelector(".pause-btn");
let userScaleInput    = document.querySelector(".userScaleInput");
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
    let delta = 50 * canvasScale;
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-canvas.width / 2, canvasOrigin.y);
    ctx.lineTo(canvas.width / 2, canvasOrigin.y);
    ctx.stroke();

    ctx.lineWidth = 0.5;
    for (let x = canvasOrigin.x; x < canvas.width * 2; x += delta) {
        ctx.beginPath();
        ctx.moveTo(x, -canvas.height / 2);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    for (let x = canvasOrigin.x; x > -canvas.width * 2; x -= delta) {
        ctx.beginPath();
        ctx.moveTo(x, -canvas.height / 2);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    // Y-axis
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvasOrigin.x, -canvas.height / 2);
    ctx.lineTo(canvasOrigin.x, canvas.height / 2);
    ctx.stroke();

    ctx.lineWidth = 0.5;
    for (let y = canvasOrigin.y; y < canvas.width * 2; y += delta) {
        ctx.beginPath();
        ctx.moveTo(-canvas.width / 2, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
    for (let y = canvasOrigin.y; y > -canvas.width * 2; y -= delta) {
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
    }
    console.log("mouse:", mouseX, mouseY);
    redraw();
}

function calculateHeightPointCoordinates(p2, p3, p4) {
    p3p4 = {x: (p4.y - p3.y), y: -(p4.x - p3.x)};
    perpendicular = {x: -p3p4.y, y: p3p4.x}
    c1 = -(p3p4.x * p3.x + p3p4.y * p3.y); 
    c2 = -(perpendicular.x * p2.x + perpendicular.y * p2.y);

    x = (p3p4.y * c2 - perpendicular.y * c1) / 
        (p3p4.x * perpendicular.y - p3p4.y * perpendicular.x);
    y = (perpendicular.x * c1 - p3p4.x * c2) / 
        (p3p4.x * perpendicular.y - p3p4.y * perpendicular.x);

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
        if(paused)
        {
            t -= 0.01
        }
        redraw();
        await sleep(35);
    }
    for (let i = 0; i < shapeA.length; i++) {
        midPoints[i] = lerp(shapeA[i], shapeB[i], 1);
    }
    redraw();
    
}

//let translateVec = {x: 0, y: 0};
let transformArr = [];
let paused = false;
let canvasScale = 1;
let userScale = parseFloat(userScaleInput.value) || 0.5;
let canvasOrigin = {x: 0, y: 0};
let prev = JSON.parse(JSON.stringify(transPoints));
let matriciesJSON = ''
async function fullAnimation(){

    let reflectAngleVector = {x: mirrorVector[0].x - mirrorVector[1].x, y: mirrorVector[0].y - mirrorVector[1].y}
    let translateVec = calculateHeightPointCoordinates(canvasOrigin, mirrorVector[0], mirrorVector[1]);

    let reflect = new AffineTransformMatrix().
        translate(2 * translateVec.x , 2 * translateVec.y).
        reflect(Math.PI / 2 - Math.atan2(reflectAngleVector.x, reflectAngleVector.y));

    let tmp = JSON.parse(JSON.stringify(transPoints));
    tmp.forEach(point => {
        reflect.applyToPoint(point)
    });
    let centroid = 
        {x: 0.3333 * (tmp[0].x + tmp[1].x + tmp[2].x), 
         y: 0.3333* (tmp[0].y + tmp[1].y + tmp[2].y)};

    let scale = new AffineTransformMatrix().
        translate(centroid.x, centroid.y).
        scale(userScale, userScale).
        translate( -centroid.x, -centroid.y);
    
    let transformArr = [reflect, scale, scale.invert(), reflect.invert()];
    let transformArrNames = ["reflect", "scale", "scale.invert()", "reflect.invert()"];

    for (let i = 0; i < transformArr.length; i++) {
        matriciesJSON += '\n' + transformArrNames[i] + '\n' + JSON.stringify(transformArr[i], null, 2);
    }

    for (let i = 0; i < transformArr.length; i++) {
        prev = JSON.parse(JSON.stringify(transPoints));
        transPoints.forEach(point => {
            transformArr[i].applyToPoint(point);
        }); 
        await playAnimation(prev, transPoints);
    }
}

drawAxis();

let scrollDirection = 1;
let prevCanvasScale = canvasScale;
canvas.addEventListener('click', handleCanvasClick)
playBtn.addEventListener('click', fullAnimation);
pauseBtn.addEventListener('click', (e) => {paused ^= true});
window.addEventListener("wheel", function(event) {
    if(event.shiftKey)
        return;
    if (event.wheelDelta > 0) {
        scrollDirection = -1;
    }else{
        scrollDirection = 1;
    }
    console.log(event.deltaX);
    console.log(event.deltaY);

    let translate = new AffineTransformMatrix().translate(event.deltaX, Math.sign(event.deltaY) * 10);
    points.forEach(point => {
       translate.applyToPoint(point); 
    });
    transPoints.forEach(point => {
       translate.applyToPoint(point); 
    });
    /*midPoints.forEach(point => {
       translate.applyToPoint(point); 
    });*/
    prev.forEach(point => {
       translate.applyToPoint(point); 
    });
    mirrorVector.forEach(point => {
       translate.applyToPoint(point); 
    });
    translate.applyToPoint(canvasOrigin);
    
    redraw();
})
window.addEventListener("wheel", function(event) {
    if(!event.shiftKey)
        return;
    if (event.wheelDelta > 0) {
        scrollDirection = -1;
    }else{
        scrollDirection = 1;
    }
    prevCanvasScale = canvasScale;
    canvasScale += scrollDirection / 10;
    if(canvasScale < 0.05)
        canvasScale = 0.05
    if(canvasScale > 400 / 50)
        canvasScale = 400 / 50
    let scale = new AffineTransformMatrix().
        translate(canvasOrigin.x, canvasOrigin.y).
        scale(canvasScale, canvasScale);
    let prevScale = new AffineTransformMatrix().
        translate(canvasOrigin.x, canvasOrigin.y).
        scale(prevCanvasScale, prevCanvasScale);
    scale = prevScale.invert().multiply(scale);
    points.forEach(point => {
       scale.applyToPoint(point); 
    });
    transPoints.forEach(point => {
       scale.applyToPoint(point); 
    });
    /*midPoints.forEach(point => {
       scale.applyToPoint(point); 
    });*/
    prev.forEach(point => {
       scale.applyToPoint(point); 
    });
    mirrorVector.forEach(point => {
       scale.applyToPoint(point); 
    });
    scale.applyToPoint(canvasOrigin);

    redraw();
})

userScaleInput.addEventListener("input", () => {
    userScale = parseFloat(userScaleInput.value)
    console.log("value: ", userScaleInput.value);
    console.log("scale: ", userScale);
})

let create = document.getElementById('matrixDownload');
let saveBtn = document.getElementById('imageDownload');

let textFile = null;
function makeTextFile(text) {
    var data = new Blob([text], { type: 'text/plain' });

    // If we are replacing a previously generated file we need to
    // manually revoke the object URL to avoid memory leaks.
    if (textFile !== null) {
        window.URL.revokeObjectURL(textFile);
    }

    textFile = window.URL.createObjectURL(data);

    // returns a URL you can use as a href
    return textFile;
};
create.addEventListener('click', function () {
    var link = document.createElement('a');
    link.setAttribute('download', 'info.txt');
    link.href = makeTextFile(matriciesJSON);
    document.body.appendChild(link);

    // wait for the link to be added to the document
    window.requestAnimationFrame(function () {
        var event = new MouseEvent('click');
        link.dispatchEvent(event);
        document.body.removeChild(link);
    });

}, false);

saveBtn.addEventListener("click", ()=>{
    var image = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");  // here is the most important part because if you dont replace you will get a DOM 18 exception.
    window.location.href=image; // it will save locally
});

