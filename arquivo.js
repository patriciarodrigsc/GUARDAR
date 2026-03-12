var interface = {
  mouseX: 0,
  mouseY: 0,
  buttonDown: false,
  clear: function () {
    this.mouseX = 0;
    this.mouseY = 0;
    this.buttonDown = false;
  },
  setXY: function (x, y) {
    this.mouseX = x;
    this.mouseY = y;
  }
}


function construaInterface() {
  interface.botaoC = document.getElementById('Botao_C');
  interface.botaoB = document.getElementById('Botao_B');
  interface.botaoD = document.getElementById('Botao_D');
  interface.botaoE = document.getElementById('Botao_E');

  interface.botaoC.onclick = callbackBotaoV;
  interface.botaoB.onclick = callbackBotaoV;
  // interface.botaoD.onclick = callbackBotaoH;
  // interface.botaoE.onclick = callbackBotaoH;

  interface.barraR = document.getElementById('Barra R');
  interface.barraG = document.getElementById('Barra G');
  interface.barraB = document.getElementById('Barra B');
  interface.barraP = document.getElementById('Passo');
  interface.barraL = document.getElementById('Lado');

  interface.barraR.onchange = callbackBarraMudeCor;
  interface.barraG.onchange = callbackBarraMudeCor;
  interface.barraB.onchange = callbackBarraMudeCor;
  interface.barraP.onchange = callbackBarraMudePasso;
  interface.barraL.onchange = callbackBarraMudeLado;// TODO
  
  callbackBarraMudeCor();
  callbackBarraMudePasso();
}

function callbackBarraMudeLado(e) {
  let r = interface.barraL.value;

// 
}


function callbackBotaoV(e){
  let lado = interface.barraL.value;
  ctx.clearRect(0, 0, lado, lado);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  console.log(e);
  interface.mouseX + interface.barraP.value,
  desenheFillRect();
  

}

function onMouseDownCallback(e) {
  interface.setXY(e.offsetX, e.offsetY);
  interface.buttonDown = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  desenheFillRect(interface.mouseY, interface.mouseX, interface.barraL.value, interface.barraL.value);
}

function onMouseUpCallback(e) {
  // interface.clear();
  let lado = interface.barraL.value;


}

function callbackBarraMudeCor(e) {
  let r = interface.barraR.value;
  let g = interface.barraG.value;
  let b = interface.barraB.value;

  let novacor = `rgb(${r}, ${g}, ${b})`;
  ctx.fillStyle = novacor;
}

function callbackBarraMudePasso(e){
  let p = interface.barraP.value;

  let novopasso = p;
}

window.onload = main; 

var ctx, canvas;  

function main() {
  canvas = document.getElementById('meucanvas');
  ctx = canvas.getContext('2d');
  if (!ctx) alert("Não consegui abrir o contexto 2d :-( ");
  canvas.onmousedown = onMouseDownCallback;
  canvas.onmouseup = onMouseUpCallback;
  

  construaInterface()
};


function desenheFillRect(x, y, w, h) {
  let quad = new Path2D();
  quad.moveTo(x, y);
  quad.lineTo(x + w, y);
  quad.lineTo(x + w, y + h);
  quad.lineTo(x, y + h);
  quad.closePath();
  ctx.fill(quad);
}
