// Contadores
let eyeCount = 0, mouthCount = 0, browCount = 0;

// Estados previos
let prevEyesClosed = false, prevMouthOpen = false, prevBrowsRaised = false;

// Función para calcular distancia entre dos puntos
function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// Función para detectar movimientos
function detectMovements(landmarks) {
  // Índices de MediaPipe:
  // Ojos: 33 (esquina derecha) y 263 (esquina izquierda)
  // Párpados: 159, 145 (ojo derecho), 386, 374 (ojo izquierdo)
  // Boca: 13 (labio sup) y 14 (labio inf)
  // Cejas: 65 (derecha), 295 (izquierda)

  // --- Parpadeo ---
  const rightEyeDist = distance(landmarks[159], landmarks[145]);
  const leftEyeDist = distance(landmarks[386], landmarks[374]);
  const eyesClosed = rightEyeDist < 0.015 && leftEyeDist < 0.015;
  if (!prevEyesClosed && eyesClosed) {
    eyeCount++;
  }
  prevEyesClosed = eyesClosed;

  // --- Boca abierta ---
  const mouthDist = distance(landmarks[13], landmarks[14]);
  const mouthOpen = mouthDist > 0.03;
  if (!prevMouthOpen && mouthOpen) {
    mouthCount++;
  }
  prevMouthOpen = mouthOpen;

  // --- Cejas levantadas (normalizado) ---
  // Usamos el ancho del ojo como referencia para que no dependa de la distancia a la cámara
  const eyeWidth = distance(landmarks[33], landmarks[263]);
  const browDistRight = distance(landmarks[65], landmarks[159]) / eyeWidth;   // ceja derecha
  const browDistLeft = distance(landmarks[295], landmarks[386]) / eyeWidth;   // ceja izquierda

  // Consideramos cejas levantadas si suben al menos 25% del ancho del ojo
  const browsRaised = browDistRight > 0.25 || browDistLeft > 0.25;

  if (!prevBrowsRaised && browsRaised) {
    browCount++;
  }
  prevBrowsRaised = browsRaised;

  // --- Actualizar en DOM ---
  document.getElementById("eyeCount").innerText = eyeCount;
  document.getElementById("mouthCount").innerText = mouthCount;
  document.getElementById("browCount").innerText = browCount;
}
