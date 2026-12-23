const canvas = document.getElementById("canvas");
const canvas2 = document.getElementById("canvas2");
const ctx = canvas.getContext("2d");

let convertButton = document.getElementById('convert');
let playButton = document.getElementById('color-play');
let saveBtn = document.getElementById('save');
let diffLabel = document.getElementById('diff');

const hoveredColor = document.getElementById("hovered-color");
const selectedColor = document.getElementById("selected-color");

const inputRangesRGB = document.querySelectorAll(".RGB");
const inputRangesHSV = document.querySelectorAll(".HSV");

let img = new Image();
let origImage;

function handleFiles(event) {
    img.src = URL.createObjectURL(event.target.files[0]);
    img.onload = function() {
        ctx.drawImage(img, 0,0);
    }
}

const fileSelect = document.getElementById("input");
fileSelect.addEventListener('change', handleFiles);

function RGBtoHSV(r, g, b){
    r = r / 255;
    g = g / 255;
    b = b / 255;

    min = Math.min(r, g, b);
    max = Math.max(r, g, b);

    let h, s;
    if(max == min || max == 0){
        h = 0
    }else if (max == r){
        h = 60 * (g - b) / (max - min); 
        if(g < b){ h += 360; }
    }else if (max == g){
        h = 60 * (b - r) / (max - min) + 120; 
    }else if (max == b){
        h = 60 * (r - g) / (max - min) + 240; 
    }

    if(max == 0){
        s = 0;
    }else{
        s = (1 - min / max) * 100;
    }

    return {h: h, s: s, v: max * 100};
}

function HSVtoRGB(h, s, v){
    /*hi = h / 60;
    vMin = (100 - s) * v / 100;
    a = (v - vMin) * hi / 60;
    vInc = vMin + a;
    vDec = v - a;
    switch(hi){
        case 0: r = v;    g = vInc; b = vMin; break;
        case 1: r = vDec; g = v;    b = vMin; break;
        case 2: r = vMin; g = v;    b = vInc; break;
        case 3: r = vMin; g = vDec; b = v;    break;
        case 4: r = vInc; g = vMin; b = v;    break;
        case 5: r = v;    g = vMin; b = vDec; break;
    }
    if(hi < 6){
        r = v; g = vMin; b = vDec; 
    }
    if(hi < 5){
        r = vInc; g = vMin; b = v;
    }
    if(hi < 4){
        r = vMin; g = vDec; b = v;
    }
    if(hi < 3){
        r = vMin; g = v;    b = vInc; 
    }
    if(hi < 2){
        r = vDec; g = v;    b = vMin;
    }
    if(hi < 1){
        r = v; g = vInc; b = vMin; 
    }

    return {r: Math.round(r * 2.55), g: Math.round(g * 2.55), b: Math.round(b * 2.55)};
    */
    let r, g, b, i, f, p, q, t;
    h /= 360;
    s /= 100;
    v /= 100;
    i = Math.floor(h * 6);
    f = h * 6 - i;
    p = v * (1 - s);
    q = v * (1 - f * s);
    t = v * (1 - (1 - f) * s);
    switch (i % 6) {
        case 0:
            r = v, g = t, b = p;
            break;
        case 1:
            r = q, g = v, b = p;
            break;
        case 2:
            r = p, g = v, b = t;
            break;
        case 3:
            r = p, g = q, b = v;
            break;
        case 4:
            r = t, g = p, b = v;
            break;
        case 5:
            r = v, g = p, b = q;
            break;
    }
    return {r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255)};
}

function writeRgbColor(canvas, rgbColor){
    canvas.getContext('2d').font = "18px serif";
    canvas.getContext('2d').fillText(rgbColor, 20, 150);
}

function writeHSVColor(canvas, colorData){
    let hsv = RGBtoHSV(colorData[0], colorData[1], colorData[2]);
    canvas.getContext('2d').font = "18px serif";
    let hsvColor = `HSV(${hsv.h.toFixed(2)}, ${hsv.s.toFixed(2)}, ${hsv.v.toFixed(2)})`;
    canvas.getContext('2d').fillText(hsvColor, 20, 200);
}

let selectedColorData = selectedColor.getContext('2d').getImageData(0,0,1,1).data;
let rgbArr = [];
selectedColorData[3] = 255;

function pick(event, destination) {
    const bounding = canvas.getBoundingClientRect();
    const x = event.clientX - bounding.left;
    const y = event.clientY - bounding.top;
    const pixel = ctx.getImageData(x, y, 1, 1);
    const data = pixel.data;

    const rgbColor = `rgb(${data[0]} ${data[1]} ${data[2]} / ${data[3] / 255})`;
    destination.style.background = rgbColor;
    destination.getContext('2d').clearRect(0 , 0, destination.width, destination.height);
    writeRgbColor(destination, rgbColor);
    writeHSVColor(destination, data);

    return data;
}

function showDiffernce(event) {
    const bounding = canvas2.getBoundingClientRect();
    const x = event.clientX - bounding.left;
    const y = event.clientY - bounding.top;

    let diff = rgbArr[Math.floor(x + y * canvas.width)];
    console.log(x + y * canvas.width);
    const rgbColor = `rgb(${diff.r} ${diff.g} ${diff.b} / ${1})`;
    if(diff.r == 0 && diff.g == 0 && diff.b == 0)
        diffLabel.innerHTML = "Colors are matching!";
    else
        diffLabel.innerHTML = "Colors are different: " + rgbColor;

    
}

function checkIfSimilar(){
    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let imageData2 = canvas2.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    let colorArr =  imageData.data;
    let colorArr2 =  imageData2.data;
    for (let i = 0; i < colorArr.length; i += 4) {
        if(colorArr[i] != colorArr2[i] ||
            colorArr[i + 1] != colorArr2[i + 1] ||
            colorArr[i + 2] != colorArr2[i + 2]
        )
        {
            colorArr2[i] = 255;
            colorArr2[i + 1] = 0;
            colorArr2[i + 2] = 255;
            
        }
    }
    canvas2.getContext('2d').putImageData(imageData2, 0, 0)



}

function changeColorByHSV(selectedColorData, canvas){
    let tmp = {h: 0, s: 0, v: 0};
    tmp.h = inputRangesHSV[0].value;
    tmp.s = inputRangesHSV[1].value;
    tmp.v = inputRangesHSV[2].value;
    let rgb = HSVtoRGB(tmp.h, tmp.s, tmp.v);
    inputRangesRGB[0].value = rgb.r;
    inputRangesRGB[1].value = rgb.g;
    inputRangesRGB[2].value = rgb.b;
    selectedColorData[0] = rgb.r;
    selectedColorData[1] = rgb.g;
    selectedColorData[2] = rgb.b;
    const rgbColor = `rgb(${selectedColorData[0]} ${selectedColorData[1]} ${selectedColorData[2]} / ${1})`;
    canvas.style.background = rgbColor;
    canvas.getContext('2d').clearRect(0 , 0, canvas.width, canvas.height);
    writeRgbColor(selectedColor, rgbColor);
    writeHSVColor(selectedColor, selectedColorData);
    document.querySelector(".HValue").innerHTML = inputRangesHSV[0].value;

}

function changeColorByRGB(selectedColorData, canvas){
    selectedColorData[0] = inputRangesRGB[0].value;
    selectedColorData[1] = inputRangesRGB[1].value;
    selectedColorData[2] = inputRangesRGB[2].value;
    let tmp = RGBtoHSV(selectedColorData[0], selectedColorData[1], selectedColorData[2]);
    inputRangesHSV[0].value = tmp.h;
    inputRangesHSV[1].value = tmp.s;
    inputRangesHSV[2].value = tmp.v;
    const rgbColor = `rgb(${selectedColorData[0]} ${selectedColorData[1]} ${selectedColorData[2]} / ${1})`;
    canvas.style.background = rgbColor;
    canvas.getContext('2d').clearRect(0 , 0, canvas.width, canvas.height);
    writeRgbColor(selectedColor, rgbColor);
    writeHSVColor(selectedColor, selectedColorData);

}

function fillConvertCanvas(){
    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let newImageData = Object.assign({}, imageData);
    console.log(newImageData);
    let colorArr =  imageData.data;
    for (let i = 0; i < colorArr.length; i += 4) {
        let hsv = RGBtoHSV(colorArr[i], colorArr[i + 1], colorArr[i + 2]);
        let rgb = HSVtoRGB(hsv.h, hsv.s, hsv.v);

        let oldRgb = {r: 0, g: 0, b: 0};

        oldRgb.r = colorArr[i] - rgb.r;
        oldRgb.g = colorArr[i + 1] - rgb.g;
        oldRgb.b = colorArr[i + 2] - rgb.b;

        colorArr[i] = rgb.r;
        colorArr[i + 1] = rgb.g;
        colorArr[i + 2] = rgb.b;

        rgbArr.push(oldRgb);
    }
    canvas2.getContext('2d').putImageData(imageData, 0, 0)

}

function setInputRanges(inputs, a, b, c){
    inputs[0].value = a;
    inputs[1].value = b;
    inputs[2].value = c;

}

function changeCanvasColor(context, oldColor, newColor){
    let imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    let colorArr =  imageData.data;
    for (let i = 0; i < colorArr.length; i += 4) {
        if(colorArr[i] == oldColor[0] && 
            colorArr[i + 1] == oldColor[1] &&
            colorArr[i + 2] == oldColor[2]
        )
        {
            colorArr[i] = newColor[0];
            colorArr[i + 1] = newColor[1];
            colorArr[i + 2] = newColor[2];
        }
    }
    context.putImageData(imageData, 0, 0);
}

canvas2.addEventListener("mousemove", (event) => showDiffernce(event));
canvas.addEventListener("mousemove", (event) => pick(event, hoveredColor));
canvas.addEventListener("click", (event) => {
    selectedColorData = pick(event, selectedColor);
    let tmp = selectedColorData;
    console.log(tmp);
    setInputRanges(inputRangesRGB, tmp[0], tmp[1], tmp[2]);
    let tmp2 = RGBtoHSV(tmp[0], tmp[1], tmp[2]);
    setInputRanges(inputRangesHSV, tmp2.h, tmp2.s, tmp2.v);

});

inputRangesRGB.forEach(input => {
    input.addEventListener("input", () => {
        let oldColor = [];
        oldColor = [...selectedColorData];
        changeColorByRGB(selectedColorData, selectedColor);
        changeCanvasColor(ctx, oldColor, selectedColorData);
    });
});

inputRangesHSV.forEach(input => {
    input.addEventListener("input", () => {
        let oldColor = [];
        oldColor = [...selectedColorData];
        changeColorByHSV(selectedColorData, selectedColor)
        changeCanvasColor(ctx, oldColor, selectedColorData);
    });
});

convertButton.addEventListener('click', ()=>
    {
        fillConvertCanvas();
        checkIfSimilar();
        document.querySelector('.hovered-color').style.display = 'none';
        document.querySelector('.selected-color').style.display = 'none';
        document.querySelector('.convert-canvas').style.display = '';
    });
playButton.addEventListener('click', ()=>
    {
        document.querySelector('.hovered-color').style.display = '';
        document.querySelector('.selected-color').style.display = '';
        document.querySelector('.convert-canvas').style.display = 'none';
    });

saveBtn.addEventListener("click", ()=>{
    var image = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");  // here is the most important part because if you dont replace you will get a DOM 18 exception.
    window.location.href=image; // it will save locally
});




