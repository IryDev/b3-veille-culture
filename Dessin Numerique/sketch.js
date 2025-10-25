// Composition linéaire monocouleur - simple et élégante
// Lignes qui se croisent et créent des motifs géométriques harmonieux

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Fond blanc pour contraste avec les lignes noires
  background(255);

  // Mode de couleur RGB standard
  colorMode(RGB, 255);

  // Couleur unique pour toutes les lignes (noir)
  stroke(0);
  strokeWeight(1.5);
  noFill();

  // Désactiver la boucle - composition statique
  noLoop();

  // Dessiner la composition
  drawLinearComposition();
}

function drawLinearComposition() {
  // Paramètres de la composition
  let centerX = width / 2;
  let centerY = height / 2;
  let maxRadius = min(width, height) * 0.45;

  // Dessiner des lignes radiales qui se croisent
  drawRadialLines(centerX, centerY, maxRadius);

  // Dessiner des cercles concentriques pour créer de la profondeur
  drawConcentricCircles(centerX, centerY, maxRadius);

  // Dessiner des lignes horizontales et verticales qui se croisent
  drawGridLines(centerX, centerY, maxRadius);

  // Ajouter des lignes diagonales pour plus de dynamisme
  drawDiagonalLines(centerX, centerY, maxRadius);
}

// Fonction pour dessiner des lignes radiales depuis le centre
function drawRadialLines(cx, cy, radius) {
  let numLines = 24; // Nombre de lignes radiales

  for (let i = 0; i < numLines; i++) {
    let angle = (TWO_PI / numLines) * i;

    // Calculer le point final de la ligne
    let x = cx + cos(angle) * radius;
    let y = cy + sin(angle) * radius;

    // Dessiner la ligne depuis le centre
    line(cx, cy, x, y);
  }
}

// Fonction pour dessiner des cercles concentriques
function drawConcentricCircles(cx, cy, maxRadius) {
  let numCircles = 8;

  for (let i = 1; i <= numCircles; i++) {
    let radius = (maxRadius / numCircles) * i;
    ellipse(cx, cy, radius * 2);
  }
}

// Fonction pour dessiner des lignes de grille
function drawGridLines(cx, cy, size) {
  let spacing = size / 6;

  // Lignes horizontales
  for (let i = -3; i <= 3; i++) {
    let y = cy + i * spacing;
    line(cx - size, y, cx + size, y);
  }

  // Lignes verticales
  for (let i = -3; i <= 3; i++) {
    let x = cx + i * spacing;
    line(x, cy - size, x, cy + size);
  }
}

// Fonction pour dessiner des lignes diagonales
function drawDiagonalLines(cx, cy, size) {
  // Lignes diagonales principales (X)
  line(cx - size, cy - size, cx + size, cy + size);
  line(cx - size, cy + size, cx + size, cy - size);

  // Lignes diagonales secondaires
  let offset = size * 0.5;
  line(cx - size, cy - offset, cx + offset, cy + size);
  line(cx - offset, cy - size, cx + size, cy + offset);
  line(cx - size, cy + offset, cx + offset, cy - size);
  line(cx - offset, cy + size, cx + size, cy - offset);
}

// Réajuster le canvas si la fenêtre est redimensionnée
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(255);
  drawLinearComposition();
}
