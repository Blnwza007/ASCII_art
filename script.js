const density = 'Ñ@#W$9876543210?!abc;:+=-,._       '
let got;
let vdd;

 /*function preload() {
  got = loadImage('DSC05778.JPG')
}*/

function setup() {
  vdd = createCapture(VIDEO);
  vdd.size(100, 100);
  /*noLoop()*/
  /*createCanvas(vdd.width, vdd.height)*/
  vdd.position(0, 0);
  frameRate(24);
}

function draw() {
  background(0);
  vdd.loadPixels()
  const w =  width / vdd.width
  const h = height / vdd.height

  for (let j = 0; j < vdd.height; j++) {
    for (let i = 0; i < vdd.width; i++) {
      const pixelIndex = (i + j * vdd.width) * 4;
      const r = vdd.pixels[pixelIndex + 0];
      const g = vdd.pixels[pixelIndex + 1];
      const b = vdd.pixels[pixelIndex + 2];
      const avg = (r + g + b)/ 3
      const charIndex = floor(map(avg, 0, 255, density.length-1, 0));
      const c = density.charAt(charIndex);

      noStroke()    
      fill(r, g, b)
      /* square(i * w, j * h, w) */ 
      textSize(w)
      textAlign(CENTER, CENTER)
      text(c, i * w + w * 0.5, j * h + h * 0.5) 
    }
  }
}
