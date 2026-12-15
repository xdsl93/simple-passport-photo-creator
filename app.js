const photoInput = document.querySelector("#photoInput");
const dropZone = document.querySelector("#dropZone");
const previewArea = document.querySelector("#previewArea");
const previewPages = document.querySelector("#previewPages");
const removeButton = document.querySelector("#removeButton");
const pdfButton = document.querySelector("#pdfButton");
const installButton = document.querySelector("#installButton");
const languageSelect = document.querySelector("#languageSelect");
const widthInput = document.querySelector("#widthInput");
const heightInput = document.querySelector("#heightInput");
const photoCountInput = document.querySelector("#photoCountInput");
const statusMessage = document.querySelector("#statusMessage");
const cropStage = document.querySelector("#cropStage");
const cropCanvas = document.querySelector("#cropCanvas");
const cropZoomInput = document.querySelector("#cropZoomInput");
const cropResetButton = document.querySelector("#cropResetButton");

const CM_TO_PT = 28.3464566929;
const A4 = { width: 595.28, height: 841.89 };
const DEFAULT_PHOTO_CM = { width: 3.5, height: 4.5 };
const MAX_PHOTO_COUNT = 200;
const GRID_GAP_PT = 10;
const CANVAS_LONG_SIDE = 1350;
const CROP_MAX_ZOOM = 6;
const CROP_HANDLE_SIZE = 22;
const CROP_PREVIEW_DELAY_MS = 120;
const TRANSLATIONS = {
  it: {
    appTitle: "Generatore Fototessere PDF",
    metaDescription: "Carica una foto e ottieni un PDF A4 con 16 immagini da 3,5 x 4,5 cm. Tutto offline. Facile no?",
    eyebrow: "PWA offline",
    description: "Carica una foto e ottieni un PDF A4 con 16 immagini da 3,5 x 4,5 cm. Tutto offline. Facile no?",
    sizeControls: "Dimensioni fototessera",
    widthLabel: "Larghezza cm",
    heightLabel: "Altezza cm",
    photoCountLabel: "Numero foto",
    uploadTitle: "Carica una foto",
    uploadHint: "JPG, PNG o immagine dalla fotocamera",
    previewPages: "Anteprima fogli A4",
    removeButton: "Elimina",
    pdfButton: "Genera PDF",
    installButton: "Installa app",
    languageLabel: "Lingua",
    offlineUnavailable: "Modalita offline non disponibile in questo browser.",
    appInstalled: "App installata sul dispositivo.",
    alreadyInstalled: "L'app e gia installata su questo dispositivo.",
    installStarted: "Installazione avviata.",
    installCancelled: "Installazione annullata.",
    noPhoto: "Carica una foto prima di generare il PDF.",
    creatingPdf: "Creo il PDF...",
    shareText: "PDF con {count} fototessere {width} x {height} cm.",
    pdfShared: "PDF pronto e condiviso.",
    pdfDownloaded: "PDF scaricato. Puoi aprirlo per stamparlo.",
    pdfError: "Non sono riuscito a generare il PDF. Riprova con un'altra immagine.",
    invalidImage: "Seleziona un file immagine valido.",
    photoLoaded: "Foto caricata. Sposta o ridimensiona il riquadro per ritagliarla ({width} x {height} cm).",
    cropTitle: "Ritaglia la foto",
    cropReset: "Ripristina",
    cropZoom: "Zoom",
    cropCanvasLabel: "Area di ritaglio: trascina per spostare, frecce per muovere, + e - per lo zoom",
    cropHint: "Trascina per spostare il riquadro, usa gli angoli o lo zoom per ridimensionarlo.",
    unreadableImage: "Immagine non leggibile. Prova con un file JPG o PNG.",
    photoRemoved: "Foto eliminata. Puoi caricarne una nuova.",
    a4FitError: "Queste dimensioni non entrano in un foglio A4. Riduci larghezza o altezza.",
    invalidPhotoCount: "Inserisci un numero di foto tra 1 e 200.",
    installIos: "Su iPhone/iPad: tocca Condividi e poi Aggiungi alla schermata Home.",
    installAndroid: "Su Android: apri il menu del browser e scegli Installa app o Aggiungi a schermata Home.",
    installGeneric: "Apri il menu del browser e scegli Installa app o Aggiungi a schermata Home.",
  },
  en: {
    appTitle: "Passport Photo PDF Generator",
    metaDescription: "Upload a photo and get an A4 PDF with 16 images sized 3.5 x 4.5 cm. Fully offline. Easy, right?",
    eyebrow: "Offline PWA",
    description: "Upload a photo and get an A4 PDF with 16 images sized 3.5 x 4.5 cm. Fully offline. Easy, right?",
    sizeControls: "Passport photo dimensions",
    widthLabel: "Width cm",
    heightLabel: "Height cm",
    photoCountLabel: "Number of photos",
    uploadTitle: "Upload a photo",
    uploadHint: "JPG, PNG or camera image",
    previewPages: "A4 page preview",
    removeButton: "Remove",
    pdfButton: "Generate PDF",
    installButton: "Install app",
    languageLabel: "Language",
    offlineUnavailable: "Offline mode is not available in this browser.",
    appInstalled: "App installed on this device.",
    alreadyInstalled: "The app is already installed on this device.",
    installStarted: "Installation started.",
    installCancelled: "Installation cancelled.",
    noPhoto: "Upload a photo before generating the PDF.",
    creatingPdf: "Creating the PDF...",
    shareText: "PDF with {count} passport photos sized {width} x {height} cm.",
    pdfShared: "PDF ready and shared.",
    pdfDownloaded: "PDF downloaded. Open it to print.",
    pdfError: "I could not generate the PDF. Try again with another image.",
    invalidImage: "Select a valid image file.",
    photoLoaded: "Photo uploaded. Move or resize the frame to crop it ({width} x {height} cm).",
    cropTitle: "Crop the photo",
    cropReset: "Reset",
    cropZoom: "Zoom",
    cropCanvasLabel: "Crop area: drag to move, arrow keys to nudge, + and - to zoom",
    cropHint: "Drag to move the frame, use the corners or the zoom to resize it.",
    unreadableImage: "Image could not be read. Try a JPG or PNG file.",
    photoRemoved: "Photo removed. You can upload a new one.",
    a4FitError: "These dimensions do not fit on an A4 sheet. Reduce width or height.",
    invalidPhotoCount: "Enter a number of photos between 1 and 200.",
    installIos: "On iPhone/iPad: tap Share, then Add to Home Screen.",
    installAndroid: "On Android: open the browser menu and choose Install app or Add to Home screen.",
    installGeneric: "Open the browser menu and choose Install app or Add to Home screen.",
  },
  es: {
    appTitle: "Fotos Carnet PDF Generator",
    metaDescription: "Sube una foto y obtén un PDF A4 con 16 imágenes de 3,5 x 4,5 cm. Todo offline. Fácil, ¿no?",
    eyebrow: "PWA offline",
    description: "Sube una foto y obtén un PDF A4 con 16 imágenes de 3,5 x 4,5 cm. Todo offline. Fácil, ¿no?",
    sizeControls: "Dimensiones de la foto carnet",
    widthLabel: "Ancho cm",
    heightLabel: "Alto cm",
    photoCountLabel: "Numero de fotos",
    uploadTitle: "Sube una foto",
    uploadHint: "JPG, PNG o imagen de la cámara",
    previewPages: "Vista previa de las hojas A4",
    removeButton: "Eliminar",
    pdfButton: "Generar PDF",
    installButton: "Instalar app",
    languageLabel: "Idioma",
    offlineUnavailable: "El modo offline no esta disponible en este navegador.",
    appInstalled: "App instalada en el dispositivo.",
    alreadyInstalled: "La app ya esta instalada en este dispositivo.",
    installStarted: "Instalacion iniciada.",
    installCancelled: "Instalacion cancelada.",
    noPhoto: "Sube una foto antes de generar el PDF.",
    creatingPdf: "Creando el PDF...",
    shareText: "PDF con {count} fotos carnet de {width} x {height} cm.",
    pdfShared: "PDF listo y compartido.",
    pdfDownloaded: "PDF descargado. Abrelo para imprimirlo.",
    pdfError: "No pude generar el PDF. Intentalo con otra imagen.",
    invalidImage: "Selecciona un archivo de imagen valido.",
    photoLoaded: "Foto cargada. Mueve o redimensiona el marco para recortarla ({width} x {height} cm).",
    cropTitle: "Recorta la foto",
    cropReset: "Restablecer",
    cropZoom: "Zoom",
    cropCanvasLabel: "Área de recorte: arrastra para mover, flechas para desplazar, + y - para el zoom",
    cropHint: "Arrastra para mover el marco, usa las esquinas o el zoom para redimensionarlo.",
    unreadableImage: "No se puede leer la imagen. Prueba con un archivo JPG o PNG.",
    photoRemoved: "Foto eliminada. Puedes subir una nueva.",
    a4FitError: "Estas dimensiones no caben en una hoja A4. Reduce el ancho o el alto.",
    invalidPhotoCount: "Introduce un numero de fotos entre 1 y 200.",
    installIos: "En iPhone/iPad: toca Compartir y luego Añadir a pantalla de inicio.",
    installAndroid: "En Android: abre el menu del navegador y elige Instalar app o Añadir a pantalla de inicio.",
    installGeneric: "Abre el menu del navegador y elige Instalar app o Añadir a pantalla de inicio.",
  },
};

let selectedImage = null;
// Crop state in source-image pixels: frame center and zoom relative to the largest frame that fits.
let cropState = null;
let cropDrag = null;
let cropView = { scale: 1, dpr: 1 };
let previewTimer = 0;
let installPromptEvent = null;
let currentLanguage = getInitialLanguage();
const isStandalone =
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;

applyTranslations();

if (isStandalone) {
  installButton.hidden = true;
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      setStatus(t("offlineUnavailable"));
    });
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPromptEvent = event;
  installButton.hidden = false;
});

window.addEventListener("appinstalled", () => {
  installPromptEvent = null;
  installButton.hidden = true;
  setStatus(t("appInstalled"));
});

photoInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) {
    loadPhoto(file);
  }
});

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  localStorage.setItem("preferredLanguage", currentLanguage);
  applyTranslations();
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragging");
  });
});

dropZone.addEventListener("drop", (event) => {
  const file = event.dataTransfer?.files?.[0];
  if (file) {
    loadPhoto(file);
  }
});

[widthInput, heightInput, photoCountInput].forEach((input) => {
  input.addEventListener("input", () => {
    if (selectedImage) {
      clampCrop();
      drawCropEditor();
      setStatus(drawPreview(getPrintSettings()));
    }
  });
});

cropZoomInput.addEventListener("input", () => {
  if (!cropState) {
    return;
  }
  cropState.zoom = clamp(Number(cropZoomInput.value), 1, CROP_MAX_ZOOM);
  onCropChanged();
});

cropResetButton.addEventListener("click", () => {
  if (!selectedImage) {
    return;
  }
  resetCrop();
  onCropChanged();
});

cropCanvas.addEventListener("pointerdown", (event) => {
  if (!cropState) {
    return;
  }
  event.preventDefault();
  cropCanvas.focus({ preventScroll: true });
  const point = getCanvasPoint(event);
  const rect = getCropRect();
  const corner = getCropCornerAt(point, rect);
  cropDrag = corner
    ? {
        type: "resize",
        anchor: {
          x: corner.x === rect.x ? rect.x + rect.width : rect.x,
          y: corner.y === rect.y ? rect.y + rect.height : rect.y,
        },
      }
    : { type: "move", start: point, startCenter: { x: cropState.cx, y: cropState.cy } };
  cropCanvas.setPointerCapture(event.pointerId);
});

cropCanvas.addEventListener("pointermove", (event) => {
  if (!cropState) {
    return;
  }
  const point = getCanvasPoint(event);

  if (!cropDrag) {
    cropCanvas.style.cursor = getCropCornerAt(point, getCropRect()) ? "nwse-resize" : "move";
    return;
  }

  if (cropDrag.type === "move") {
    cropState.cx = cropDrag.startCenter.x + point.x - cropDrag.start.x;
    cropState.cy = cropDrag.startCenter.y + point.y - cropDrag.start.y;
  } else {
    resizeCropFromAnchor(cropDrag.anchor, point);
  }
  onCropChanged();
});

["pointerup", "pointercancel"].forEach((eventName) => {
  cropCanvas.addEventListener(eventName, (event) => {
    if (cropDrag && cropCanvas.hasPointerCapture(event.pointerId)) {
      cropCanvas.releasePointerCapture(event.pointerId);
    }
    cropDrag = null;
  });
});

cropCanvas.addEventListener("wheel", (event) => {
  if (!cropState) {
    return;
  }
  event.preventDefault();
  cropState.zoom = clamp(cropState.zoom * Math.exp(-event.deltaY * 0.0015), 1, CROP_MAX_ZOOM);
  onCropChanged();
}, { passive: false });

cropCanvas.addEventListener("keydown", (event) => {
  if (!cropState) {
    return;
  }
  const { width } = getCropRect();
  const step = width * (event.shiftKey ? 0.1 : 0.02);
  const moves = {
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
    ArrowUp: [0, -step],
    ArrowDown: [0, step],
  };

  if (moves[event.key]) {
    cropState.cx += moves[event.key][0];
    cropState.cy += moves[event.key][1];
  } else if (event.key === "+" || event.key === "=") {
    cropState.zoom = clamp(cropState.zoom * 1.1, 1, CROP_MAX_ZOOM);
  } else if (event.key === "-" || event.key === "_") {
    cropState.zoom = clamp(cropState.zoom / 1.1, 1, CROP_MAX_ZOOM);
  } else {
    return;
  }
  event.preventDefault();
  onCropChanged();
});

if ("ResizeObserver" in window) {
  new ResizeObserver(() => {
    if (selectedImage && !previewArea.hidden) {
      drawCropEditor();
    }
  }).observe(cropStage);
}

removeButton.addEventListener("click", () => {
  clearPhoto();
});

installButton.addEventListener("click", async () => {
  if (isStandalone) {
    installButton.hidden = true;
    setStatus(t("alreadyInstalled"));
    return;
  }

  if (installPromptEvent) {
    installPromptEvent.prompt();
    const result = await installPromptEvent.userChoice;
    installPromptEvent = null;
    installButton.hidden = true;
    setStatus(
      result.outcome === "accepted"
        ? t("installStarted")
        : t("installCancelled")
    );
    return;
  }

  setStatus(getInstallInstructions());
});

pdfButton.addEventListener("click", async () => {
  if (!selectedImage) {
    setStatus(t("noPhoto"));
    return;
  }

  try {
    const { size, photoCount, pageLayouts, error } = getPrintSettings();
    if (error) {
      setStatus(error);
      return;
    }

    pdfButton.disabled = true;
    setStatus(t("creatingPdf"));
    const photo = createPassportCanvas(selectedImage, ...getOutputCanvasSize(size));
    const jpeg = await canvasToJpegBytes(photo);
    const pdfBytes = createPdf(jpeg.bytes, photo.width, photo.height, pageLayouts);
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const fileName = getPdfFileName(pageLayouts, photoCount);
    const file = new File([blob], fileName, { type: "application/pdf" });

    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        title: t("appTitle"),
        text: t("shareText", {
          count: photoCount,
          width: formatCm(size.width),
          height: formatCm(size.height),
        }),
        files: [file],
      });
      setStatus(t("pdfShared"));
    } else {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setStatus(t("pdfDownloaded"));
    }
  } catch (error) {
    setStatus(t("pdfError"));
  } finally {
    pdfButton.disabled = false;
  }
});

async function loadPhoto(file) {
  if (!file.type.startsWith("image/")) {
    setStatus(t("invalidImage"));
    return;
  }

  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    selectedImage = bitmap;
    resetCrop();
    const settings = getPrintSettings();
    dropZone.hidden = true;
    previewArea.hidden = false;
    drawCropEditor();
    const error = drawPreview(settings);
    const { size } = settings;
    setStatus(
      error || t("photoLoaded", {
        width: formatCm(size.width),
        height: formatCm(size.height),
      })
    );
  } catch (error) {
    setStatus(t("unreadableImage"));
  }
}

function drawPreview({ size, pageLayouts, error }) {
  if (error) {
    previewPages.replaceChildren();
    previewPages.hidden = true;
    return error;
  }

  const crop = createPassportCanvas(selectedImage, ...getOutputCanvasSize(size));
  const photoUrl = crop.toDataURL("image/jpeg", 0.94);
  const pages = pageLayouts.map((layout) => {
    const page = document.createElement("div");
    page.className = "preview-page";
    page.style.aspectRatio = `${A4.width} / ${A4.height}`;

    for (const { x, top } of getPagePhotoPositions(layout)) {
      const photo = document.createElement("img");
      photo.alt = "";
      photo.style.left = `${x / A4.width * 100}%`;
      photo.style.top = `${top / A4.height * 100}%`;
      photo.style.width = `${layout.photoPt.width / A4.width * 100}%`;
      photo.style.height = `${layout.photoPt.height / A4.height * 100}%`;
      photo.src = photoUrl;
      page.append(photo);
    }

    return page;
  });

  previewPages.replaceChildren(...pages);
  previewPages.hidden = false;
  return "";
}

function clearPhoto() {
  selectedImage = null;
  cropState = null;
  cropDrag = null;
  clearTimeout(previewTimer);
  photoInput.value = "";
  previewPages.replaceChildren();
  previewPages.hidden = true;
  previewArea.hidden = true;
  dropZone.hidden = false;
  setStatus(t("photoRemoved"));
}

function createPassportCanvas(image, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);

  const crop = getCropRect();

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, width, height);
  return canvas;
}

function getTargetRatio() {
  const size = getPhotoSizeCm();
  return size.width / size.height;
}

function getMaxCropSize() {
  const ratio = getTargetRatio();
  const width = Math.min(selectedImage.width, selectedImage.height * ratio);
  return { width, height: width / ratio };
}

function resetCrop() {
  cropState = {
    cx: selectedImage.width / 2,
    cy: selectedImage.height / 2,
    zoom: 1,
  };
}

function clampCrop() {
  if (!cropState) {
    return;
  }
  cropState.zoom = clamp(cropState.zoom, 1, CROP_MAX_ZOOM);
  const max = getMaxCropSize();
  const halfWidth = max.width / cropState.zoom / 2;
  const halfHeight = max.height / cropState.zoom / 2;
  cropState.cx = clamp(cropState.cx, halfWidth, selectedImage.width - halfWidth);
  cropState.cy = clamp(cropState.cy, halfHeight, selectedImage.height - halfHeight);
}

function getCropRect() {
  if (!cropState) {
    resetCrop();
  }
  clampCrop();
  const max = getMaxCropSize();
  const width = max.width / cropState.zoom;
  const height = max.height / cropState.zoom;
  return {
    x: cropState.cx - width / 2,
    y: cropState.cy - height / 2,
    width,
    height,
  };
}

function resizeCropFromAnchor(anchor, point) {
  const ratio = getTargetRatio();
  const max = getMaxCropSize();
  const directionX = point.x >= anchor.x ? 1 : -1;
  const directionY = point.y >= anchor.y ? 1 : -1;
  // Room available from the anchor towards the pointer, so the anchor corner stays fixed.
  const roomX = directionX > 0 ? selectedImage.width - anchor.x : anchor.x;
  const roomY = directionY > 0 ? selectedImage.height - anchor.y : anchor.y;
  const wanted = Math.max(Math.abs(point.x - anchor.x), Math.abs(point.y - anchor.y) * ratio);
  const width = clamp(
    Math.min(wanted, roomX, roomY * ratio),
    max.width / CROP_MAX_ZOOM,
    max.width
  );
  const height = width / ratio;
  cropState.zoom = max.width / width;
  cropState.cx = anchor.x + directionX * width / 2;
  cropState.cy = anchor.y + directionY * height / 2;
}

function getCropCornerAt(point, rect) {
  const tolerance = CROP_HANDLE_SIZE / cropView.scale;
  const corners = [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.width, y: rect.y },
    { x: rect.x, y: rect.y + rect.height },
    { x: rect.x + rect.width, y: rect.y + rect.height },
  ];
  return corners.find(
    (corner) => Math.abs(point.x - corner.x) <= tolerance && Math.abs(point.y - corner.y) <= tolerance
  );
}

function getCanvasPoint(event) {
  const bounds = cropCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) / cropView.scale,
    y: (event.clientY - bounds.top) / cropView.scale,
  };
}

function onCropChanged() {
  clampCrop();
  drawCropEditor();
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => {
    if (selectedImage) {
      setStatus(drawPreview(getPrintSettings()));
    }
  }, CROP_PREVIEW_DELAY_MS);
}

function drawCropEditor() {
  if (!selectedImage) {
    return;
  }

  const styles = getComputedStyle(cropStage);
  const availableWidth = cropStage.clientWidth
    - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
  const maxHeight = Math.min(420, window.innerHeight * 0.5);
  const scale = Math.min(availableWidth / selectedImage.width, maxHeight / selectedImage.height);
  if (!Number.isFinite(scale) || scale <= 0) {
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  const cssWidth = Math.round(selectedImage.width * scale);
  const cssHeight = Math.round(selectedImage.height * scale);
  cropView = { scale, dpr };
  cropCanvas.style.width = `${cssWidth}px`;
  cropCanvas.style.height = `${cssHeight}px`;
  cropCanvas.width = Math.round(cssWidth * dpr);
  cropCanvas.height = Math.round(cssHeight * dpr);

  const context = cropCanvas.getContext("2d");
  context.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
  context.imageSmoothingQuality = "high";
  context.drawImage(selectedImage, 0, 0);

  const rect = getCropRect();
  const px = 1 / scale;

  context.fillStyle = "rgba(10, 14, 13, 0.58)";
  context.beginPath();
  context.rect(0, 0, selectedImage.width, selectedImage.height);
  context.rect(rect.x, rect.y, rect.width, rect.height);
  context.fill("evenodd");

  context.strokeStyle = "rgba(255, 255, 255, 0.45)";
  context.lineWidth = px;
  context.beginPath();
  for (let i = 1; i < 3; i += 1) {
    context.moveTo(rect.x + rect.width * i / 3, rect.y);
    context.lineTo(rect.x + rect.width * i / 3, rect.y + rect.height);
    context.moveTo(rect.x, rect.y + rect.height * i / 3);
    context.lineTo(rect.x + rect.width, rect.y + rect.height * i / 3);
  }
  context.stroke();

  context.strokeStyle = "#ffffff";
  context.lineWidth = 2 * px;
  context.strokeRect(rect.x, rect.y, rect.width, rect.height);

  const handle = 14 * px;
  const thickness = 4 * px;
  context.fillStyle = "#ffffff";
  [
    [rect.x, rect.y, 1, 1],
    [rect.x + rect.width, rect.y, -1, 1],
    [rect.x, rect.y + rect.height, 1, -1],
    [rect.x + rect.width, rect.y + rect.height, -1, -1],
  ].forEach(([x, y, dx, dy]) => {
    const left = dx > 0 ? x - thickness / 2 : x - handle + thickness / 2;
    const top = dy > 0 ? y - thickness / 2 : y - handle + thickness / 2;
    context.fillRect(left, dy > 0 ? y - thickness / 2 : y - thickness / 2, handle, thickness);
    context.fillRect(dx > 0 ? x - thickness / 2 : x - thickness / 2, top, thickness, handle);
  });

  cropZoomInput.value = String(cropState.zoom);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function canvasToJpegBytes(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error("JPEG creation failed"));
          return;
        }
        resolve({ bytes: new Uint8Array(await blob.arrayBuffer()) });
      },
      "image/jpeg",
      0.94
    );
  });
}

function createPdf(jpegBytes, imageWidth, imageHeight, pageLayouts) {
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  const firstPageObject = 4;
  const objectCount = 3 + pageLayouts.length * 2;
  let length = 0;

  const appendText = (text) => appendBytes(encoder.encode(text));
  const appendBytes = (bytes) => {
    chunks.push(bytes);
    length += bytes.length;
  };

  const writeObject = (number, body) => {
    offsets[number] = length;
    appendText(`${number} 0 obj\n${body}\nendobj\n`);
  };

  appendText("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  writeObject(1, "<< /Type /Catalog /Pages 2 0 R >>");
  const pageReferences = pageLayouts
    .map((_, index) => `${firstPageObject + index * 2} 0 R`)
    .join(" ");
  writeObject(2, `<< /Type /Pages /Kids [${pageReferences}] /Count ${pageLayouts.length} >>`);

  offsets[3] = length;
  appendText(
    `3 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  appendBytes(jpegBytes);
  appendText("\nendstream\nendobj\n");

  pageLayouts.forEach((layout, index) => {
    const pageObject = firstPageObject + index * 2;
    const contentObject = pageObject + 1;
    writeObject(
      pageObject,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.width} ${A4.height}] /Resources << /XObject << /Im1 3 0 R >> >> /Contents ${contentObject} 0 R >>`
    );

    const content = createPdfContentStream(layout);
    writeObject(contentObject, `<< /Length ${content.length} >>\nstream\n${content}endstream`);
  });

  const xrefOffset = length;
  appendText(`xref\n0 ${objectCount + 1}\n0000000000 65535 f \n`);
  for (let i = 1; i <= objectCount; i += 1) {
    appendText(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }
  appendText(`trailer\n<< /Size ${objectCount + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  const output = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    output.set(chunk, position);
    position += chunk.length;
  }
  return output;
}

function createPdfContentStream(layout) {
  const { width, height } = layout.photoPt;
  return getPagePhotoPositions(layout).map(({ x, top }) => {
    const y = A4.height - top - height;
    return `q ${width.toFixed(3)} 0 0 ${height.toFixed(3)} ${x.toFixed(3)} ${y.toFixed(3)} cm /Im1 Do Q\n`;
  }).join("");
}

function getPagePhotoPositions(layout) {
  const { photoPt, columns, rows, count } = layout;
  const gridWidth = photoPt.width * columns + GRID_GAP_PT * (columns - 1);
  const gridHeight = photoPt.height * rows + GRID_GAP_PT * (rows - 1);
  const startX = (A4.width - gridWidth) / 2;
  const startY = (A4.height - gridHeight) / 2;

  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    return {
      x: startX + col * (photoPt.width + GRID_GAP_PT),
      top: startY + row * (photoPt.height + GRID_GAP_PT),
    };
  });
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function t(key, values = {}) {
  const template = TRANSLATIONS[currentLanguage]?.[key] || TRANSLATIONS.it[key] || key;
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, value),
    template
  );
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = t("appTitle");
  document.querySelector("meta[name='description']")?.setAttribute("content", t("metaDescription"));
  languageSelect.value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
}

function getInitialLanguage() {
  const stored = localStorage.getItem("preferredLanguage");
  if (stored && TRANSLATIONS[stored]) {
    return stored;
  }

  const browserLanguage = (navigator.language || "it").slice(0, 2).toLowerCase();
  return TRANSLATIONS[browserLanguage] ? browserLanguage : "it";
}

function getPhotoSizeCm() {
  return {
    width: readCmInput(widthInput, DEFAULT_PHOTO_CM.width),
    height: readCmInput(heightInput, DEFAULT_PHOTO_CM.height),
  };
}

function getPhotoCount() {
  const count = Number(photoCountInput.value);
  if (!Number.isInteger(count) || count < 1 || count > MAX_PHOTO_COUNT) {
    return 0;
  }
  return count;
}

function readCmInput(input, fallback) {
  const value = Number.parseFloat(String(input.value).replace(",", "."));
  if (!Number.isFinite(value) || value <= 0) {
    return fallback;
  }
  return value;
}

function cmToPtSize(size) {
  return {
    width: size.width * CM_TO_PT,
    height: size.height * CM_TO_PT,
  };
}

function getOutputCanvasSize(size) {
  const ratio = size.width / size.height;
  if (ratio >= 1) {
    return [CANVAS_LONG_SIDE, Math.round(CANVAS_LONG_SIDE / ratio)];
  }
  return [Math.round(CANVAS_LONG_SIDE * ratio), CANVAS_LONG_SIDE];
}

function getPrintSettings() {
  const size = getPhotoSizeCm();
  const photoCount = getPhotoCount();
  const error = photoCount ? getA4FitError(size) : t("invalidPhotoCount");
  const pageLayouts = error ? [] : createPageLayouts(size, photoCount);
  return { size, photoCount, pageLayouts, error };
}

function getA4FitError(size) {
  const photoPt = cmToPtSize(size);

  if (photoPt.width > A4.width || photoPt.height > A4.height) {
    return t("a4FitError");
  }

  return "";
}

function createPageLayouts(size, photoCount) {
  const photoPt = cmToPtSize(size);
  const maxColumns = Math.floor((A4.width + GRID_GAP_PT) / (photoPt.width + GRID_GAP_PT));
  const maxRows = Math.floor((A4.height + GRID_GAP_PT) / (photoPt.height + GRID_GAP_PT));
  const maxSquareSide = Math.min(maxColumns, maxRows);
  const pages = [];
  let remaining = photoCount;

  while (remaining > 0) {
    const columns = Math.min(Math.ceil(Math.sqrt(remaining)), maxSquareSide);
    const count = Math.min(remaining, columns * columns);
    pages.push({
      photoPt,
      columns,
      rows: Math.ceil(count / columns),
      count,
    });
    remaining -= count;
  }

  return pages;
}

function getPdfFileName(pageLayouts, photoCount) {
  const firstPage = pageLayouts[0];
  const pageSuffix = pageLayouts.length > 1 ? `-${pageLayouts.length}-pagine` : "";
  return `fototessere-${photoCount}-${firstPage.columns}x${firstPage.rows}${pageSuffix}.pdf`;
}

function formatCm(value) {
  const locales = {
    it: "it-IT",
    en: "en-US",
    es: "es-ES",
  };

  return value.toLocaleString(locales[currentLanguage] || "it-IT", {
    maximumFractionDigits: 2,
    minimumFractionDigits: value % 1 === 0 ? 0 : 1,
  });
}

function getInstallInstructions() {
  const ua = navigator.userAgent || "";
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isAndroid = /android/i.test(ua);

  if (isIos) {
    return t("installIos");
  }

  if (isAndroid) {
    return t("installAndroid");
  }

  return t("installGeneric");
}
