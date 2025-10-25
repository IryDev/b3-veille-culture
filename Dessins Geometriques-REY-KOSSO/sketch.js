// Composition géométrique statique stylée
// Mandala fractal avec motifs répétitifs et couleurs vibrantes

function setup() {
  // Créer le canvas en plein écran
  createCanvas(windowWidth, windowHeight);

  // Mode de couleur HSB pour des couleurs plus vibrantes
  colorMode(HSB, 360, 100, 100, 1);

  // Fond noir pour faire ressortir les couleurs
  background(0, 0, 0);

  // Désactiver la boucle d'animation - composition statique
  noLoop();

  // Centrer le dessin
  translate(width / 2, height / 2);

  // Dessiner la composition principale
  drawMandala();
}

function drawMandala() {
  // Paramètres du mandala
  let centerX = 0;
  let centerY = 0;
  let maxRadius = min(width, height) * 0.4; // Rayon maximum adaptatif
  let numLayers = 12; // Nombre de couches concentriques
  let numSegments = 16; // Nombre de segments par couche

  // Dessiner les couches concentriques
  for (let layer = 0; layer < numLayers; layer++) {
    let radius = (maxRadius / numLayers) * (layer + 1);
    let layerHue = (layer * 30) % 360; // Couleur qui change par couche

    // Dessiner les segments de cette couche
    for (let i = 0; i < numSegments; i++) {
      let angle1 = (TWO_PI / numSegments) * i;
      let angle2 = (TWO_PI / numSegments) * (i + 1);

      // Position des points
      let x1 = centerX + cos(angle1) * radius;
      let y1 = centerY + sin(angle1) * radius;
      let x2 = centerX + cos(angle2) * radius;
      let y2 = centerY + sin(angle2) * radius;

      // Rayon intérieur pour créer des formes trapézoïdales
      let innerRadius = radius * 0.7;
      let x3 = centerX + cos(angle2) * innerRadius;
      let y3 = centerY + sin(angle2) * innerRadius;
      let x4 = centerX + cos(angle1) * innerRadius;
      let y4 = centerY + sin(angle1) * innerRadius;

      // Couleur avec variation selon la position
      let segmentHue = (layerHue + i * 5) % 360;
      let saturation = 80 + layer * 1.5;
      let brightness = 70 + (i % 2) * 20;

      // Dessiner le segment
      fill(segmentHue, saturation, brightness, 0.9);
      stroke(segmentHue, 100, 100, 0.5);
      strokeWeight(1);

      beginShape();
      vertex(x1, y1);
      vertex(x2, y2);
      vertex(x3, y3);
      vertex(x4, y4);
      endShape(CLOSE);
    }
  }

  // Dessiner des cercles concentriques décoratifs
  for (let i = 0; i < 8; i++) {
    let circleRadius = (maxRadius / 8) * (i + 1);
    let circleHue = (i * 45) % 360;

    noFill();
    stroke(circleHue, 60, 90, 0.4);
    strokeWeight(2);
    ellipse(centerX, centerY, circleRadius * 2);
  }

  // Dessiner un motif central complexe
  drawCentralPattern(centerX, centerY, maxRadius * 0.3);

  // Ajouter des éléments décoratifs supplémentaires
  drawDecorativeElements(centerX, centerY, maxRadius);
}

// Fonction pour dessiner le motif central
function drawCentralPattern(x, y, size) {
  push();
  translate(x, y);

  // Étoile centrale avec plusieurs branches
  let numPoints = 8;
  let outerRadius = size;
  let innerRadius = size * 0.4;

  fill(0, 0, 100, 0.3); // Blanc semi-transparent
  stroke(200, 100, 100, 0.8);
  strokeWeight(2);

  beginShape();
  for (let i = 0; i < numPoints * 2; i++) {
    let angle = (TWO_PI / (numPoints * 2)) * i;
    let radius = i % 2 === 0 ? outerRadius : innerRadius;
    let px = cos(angle) * radius;
    let py = sin(angle) * radius;
    vertex(px, py);
  }
  endShape(CLOSE);

  // Cercle central
  fill(300, 80, 100, 0.6);
  noStroke();
  ellipse(0, 0, size * 0.3);

  pop();
}

// Fonction pour ajouter des éléments décoratifs
function drawDecorativeElements(centerX, centerY, maxRadius) {
  // Petites formes géométriques autour du mandala
  let numDecorations = 24;

  for (let i = 0; i < numDecorations; i++) {
    let angle = (TWO_PI / numDecorations) * i;
    let distance = maxRadius * 1.1;
    let x = centerX + cos(angle) * distance;
    let y = centerY + sin(angle) * distance;

    let hue = (i * 15) % 360;

    push();
    translate(x, y);
    rotate(angle);

    // Dessiner un petit triangle
    fill(hue, 70, 90, 0.7);
    stroke(hue, 100, 100, 0.9);
    strokeWeight(1.5);

    let triSize = 15;
    beginShape();
    vertex(0, -triSize);
    vertex(-triSize * 0.866, triSize * 0.5);
    vertex(triSize * 0.866, triSize * 0.5);
    endShape(CLOSE);

    pop();
  }

  // Lignes radiales pour plus de dynamisme
  for (let i = 0; i < 32; i++) {
    let angle = (TWO_PI / 32) * i;
    let hue = (i * 11.25) % 360;

    stroke(hue, 50, 80, 0.3);
    strokeWeight(1);

    let startRadius = maxRadius * 0.9;
    let endRadius = maxRadius * 1.15;

    let x1 = centerX + cos(angle) * startRadius;
    let y1 = centerY + sin(angle) * startRadius;
    let x2 = centerX + cos(angle) * endRadius;
    let y2 = centerY + sin(angle) * endRadius;

    line(x1, y1, x2, y2);
  }
}

// Réajuster le canvas si la fenêtre est redimensionnée
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(0, 0, 0);
  translate(width / 2, height / 2);
  drawMandala();
}
