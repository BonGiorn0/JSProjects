let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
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

/* Функція обробляє подію натискання на кнопку "OK" */
function draw(event){
    event.preventDefault();
    drawTriangle();
    dialog.close();
}

resetBtn.addEventListener("click", ()=>{
    clearField();
    creatField();
});

crtTrBtn.addEventListener("click", ()=>{
    dialog.showModal();
});

creatField();

let triangle = {
    x1: 0,
    y1: 0,
    x2: 0,
    y2: 0,
    x3: 0,
    y3: 0
}

/*Побудова системи координат для виведення/відображення трикутників. За одиницю взято 1см~50px*/
function clearField(){
    ctx.fillStyle = "white";
    ctx.fillRect( -canvas.width/2, -canvas.height/2, canvas.width, canvas.height);
}

function drawTriangle(){
    let firstPoint  = {x: Number(document.querySelector("#x1").value), 
                       y: Number(document.querySelector("#y1").value)};
    let secondPoint = {x: Number(document.querySelector("#x2").value), 
                       y: Number(document.querySelector("#y2").value)};

    triangle.x1 = firstPoint.x;
    triangle.y1 = firstPoint.y;
    
    triangle.x2 = secondPoint.x;
    triangle.y2 = secondPoint.y;

    let thirdPoint = findThirdPoint(firstPoint, secondPoint);

    triangle.x3 = thirdPoint.x;
    triangle.y3 = thirdPoint.y;

    let color = document.querySelector("#color").value;

    ctx.fillStyle = color;

    ctx.beginPath();
    ctx.moveTo(cmToPixel(firstPoint.x), cmToPixel(firstPoint.y));
    ctx.lineTo(cmToPixel(secondPoint.x), cmToPixel(secondPoint.y));
    ctx.lineTo(cmToPixel(thirdPoint.x), cmToPixel(thirdPoint.y));
    ctx.lineTo(cmToPixel(firstPoint.x), cmToPixel(firstPoint.y));

    ctx.stroke();
    ctx.fill();

    chooseApex();
}

/*Вибір форми вершин трикутників. Варіанти: немає, коло, квадрат*/ 
function chooseApex(){
    let apex = document.getElementById("selectApex").value;
    console.log(typeof apex, apex);

    if(apex == "none"){
        return;
    }
    else{
        let size = 10;
        let sizeS = size/2;
        
        ctx.fillStyle = 'grey';
        if(apex == "rect"){
            ctx.fillRect(cmToPixel(triangle.x1) - sizeS, cmToPixel(triangle.y1)- sizeS,10,10);
            ctx.fillRect(cmToPixel(triangle.x2)- sizeS, cmToPixel(triangle.y2)- sizeS,10,10);
            ctx.fillRect(cmToPixel(triangle.x3)- sizeS, cmToPixel(triangle.y3)- sizeS,10,10);
        }
        if(apex == "circle"){
            ctx.beginPath();
            ctx.arc(cmToPixel(triangle.x1), cmToPixel(triangle.y1), 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fill();
            ctx.closePath();

            ctx.beginPath();
            ctx.arc(cmToPixel(triangle.x2), cmToPixel(triangle.y2), 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fill();
            ctx.closePath();

            ctx.beginPath();
            ctx.arc(cmToPixel(triangle.x3), cmToPixel(triangle.y3), 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fill();
            ctx.closePath();
        }
    }
}

/* Пошук третьої вершини для утворення рівностороннього трикутника */
function findThirdPoint(point1, point2){
    let x1 = point1.x;
    let y1 = point1.y;
    let x2 = point2.x;
    let y2 = point2.y;

    // Обчислюємо серединну точку
    var midX = (x1 + x2) / 2;
    var midY = (y1 + y2) / 2;

    // Знаходимо нові координати
    var x3 = midX + (y2 - y1) * Math.sqrt(3) / 2;
    var y3 = midY + (x1 - x2) * Math.sqrt(3) / 2;

    return {x: x3, y: y3};
}

/* Переведення сантиметрів у пікселі */
function cmToPixel(cm) {
    function findPPI(){
        return 128;
    }
    
    return cm * findPPI() / 2.54;
}

function creatField(){ 
    ctx.strokeStyle = "black";

    //---------------------
    ctx.beginPath();
    ctx.moveTo(0, -300); // Y 
    ctx.lineTo(0,600);
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.moveTo(-300, 0); // X
    ctx.lineTo(600, 0);
    ctx.stroke();
    ctx.closePath();

    //----------------------
    ctx.font = "15px Segeo UI";
    ctx.fillStyle = "black";
    ctx.fillText("x", 285, 20);
    ctx.fillText("y",15, 290);

    ctx.fillText("1cm ~ " + Math.round(cmToPixel(1)) +"pix", 210, -275);
   
    //----------------------
    ctx.beginPath();
    ctx.strokeStyle = "red";

    for(let i = 1; i < canvas.height/2; i++){
        ctx.moveTo(- 5,cmToPixel(i));
        ctx.lineTo(5, cmToPixel(i));
    }

    for(let i = 1; i < canvas.width/2; i++){
        ctx.moveTo(cmToPixel(i), -5);
        ctx.lineTo(cmToPixel(i), 5);
    }

    for(let i = 1; i < canvas.height / 2; i++){
        ctx.moveTo(- 5, -cmToPixel(i));
        ctx.lineTo(5, -cmToPixel(i));
    }

    for(let i = 1; i < canvas.width/2; i++){
        ctx.moveTo(-cmToPixel(i), -5);
        ctx.lineTo(-cmToPixel(i), 5);
    }

    ctx.stroke();
    ctx.closePath();

    //----------------------
    ctx.font = "20px Segeo UI";
    ctx.fillText("1", cmToPixel(1) - 5, cmToPixel(1));
    ctx.fillText("-1",-cmToPixel(1) - 10, -cmToPixel(1) + 3)
}


