const density = 'Ñ@#W$9876543210?!abc;:+=-,._       '
let got;
let vdd;

 function preload() {
  got = loadImage('DSC05778.JPG')
}

function setup() {
  /*vdd = createCapture(VIDEO); */
  got.resize(100, 0);
  noLoop()
  createCanvas(got.width, got.height)
  /*vdd.position(0, 0);
  frameRate(24);*/
}

function draw() {
  background(0);
  got.loadPixels()
  const w =  width / got.width
  const h = height / got.height

  for (let j = 0; j < got.height; j++) {
    for (let i = 0; i < got.width; i++) {
      const pixelIndex = (i + j * got.width) * 4;
      const r = got.pixels[pixelIndex + 0];
      const g = got.pixels[pixelIndex + 1];
      const b = got.pixels[pixelIndex + 2];
      const avg = (r + g + b)/ 3
      const charIndex = floor(map(avg, 0, 255, density.length, 0));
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
