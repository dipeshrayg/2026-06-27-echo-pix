const canvas = document.getElementById('pixelCanvas');
const ctx = canvas.getContext('2d');

const colorPaletteSlider = document.getElementById('colorPalette');
const colorPaletteValue = document.getElementById('colorPaletteValue');
const resetButton = document.getElementById('resetButton');
const audioStatus = document.getElementById('audioStatus');
const patternDensitySlider = document.getElementById('patternDensity');
const patternDensityValue = document.getElementById('patternDensityValue');
const pauseButton = document.getElementById('pauseButton');
const resumeButton = document.getElementById('resumeButton');

// State management
let isPaused = false;
let animationFrameId;
const state = {
  colorPalette: 1,
  pattern: [],
  audioData: new Uint8Array(256),
  patternDensity: 5,
  hasAudioInput: false,
};

// Predefined color palettes
const colorPalettes = [
  ['#ff0000', '#00ff00', '#0000ff'], // Red, Green, Blue
  ['#ff00ff', '#00ffff', '#ffff00'], // Magenta, Cyan, Yellow
  ['#ff007f', '#7fff00', '#007fff'], // Neon pink, neon green, neon blue
  ['#ffaa00', '#00aaff', '#aa00ff'], // Bright orange, blue, purple
  ['#ff00cc', '#00ffcc', '#cc00ff'], // Bright pink, teal, lavender
];

// Initialize Web Audio API
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let analyser;
let audioSource;

function initializeAudio() {
  navigator.mediaDevices.getUserMedia({ audio: true })
    .then((stream) => {
      audioSource = audioContext.createMediaStreamSource(stream);
      analyser = audioContext.createAnalyser();
      audioSource.connect(analyser);
      analyser.fftSize = 256;
      audioStatus.textContent = "Audio input detected!";
      state.hasAudioInput = true;
      renderFrame();
      resetPattern(); // Initial rendering
    })
    .catch((err) => {
      audioStatus.textContent = `Audio input error: ${err.message}. Default visuals will be displayed.`;
      state.hasAudioInput = false;
      renderDefaultVisualization();
    });
}

// Utility function to reset the canvas
function resetPattern() {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  state.pattern = Array.from({ length: canvas.width }, () =>
    Array.from({ length: canvas.height }, () => Math.random() < (state.patternDensity / 10) ? 1 : 0)
  );
  renderPixelArt();
}

// Render default visualization if no audio input
function renderDefaultVisualization() {
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let x = 0; x < canvas.width; x++) {
    for (let y = 0; y < canvas.height; y++) {
      const intensity = Math.random();
      const palette = colorPalettes[state.colorPalette - 1];
      ctx.fillStyle = palette[Math.floor(intensity * (palette.length - 1))];
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

// Event listeners for interactive controls
colorPaletteSlider.addEventListener('input', (event) => {
  state.colorPalette = parseInt(event.target.value);
  colorPaletteValue.textContent = state.colorPalette;
  renderPixelArt();
});

patternDensitySlider.addEventListener('input', (event) => {
  state.patternDensity = parseInt(event.target.value);
  patternDensityValue.textContent = state.patternDensity;
  resetPattern(); // Reset pattern when density changes
});

resetButton.addEventListener('click', () => {
  resetPattern(); // Ensure canvas is cleared and redrawn with a new pattern
  audioStatus.textContent = "Pattern reset. Audio-reactive visual updated.";
  setTimeout(() => {
    audioStatus.textContent = state.hasAudioInput ? "Audio input detected!" : "Default visuals displayed."; // Restore audio status
  }, 2000);
});

pauseButton.addEventListener('click', () => {
  isPaused = true;
  cancelAnimationFrame(animationFrameId); // Stop the animation loop
  audioStatus.textContent = "Rendering paused.";
});

resumeButton.addEventListener('click', () => {
  if (isPaused) {
    isPaused = false;
    audioStatus.textContent = state.hasAudioInput ? "Rendering resumed." : "Default visuals displayed.";
    renderFrame(); // Restart rendering
  }
});

// Function to render pixel art
function renderPixelArt() {
  const palette = colorPalettes[state.colorPalette - 1];
  const { pattern, audioData } = state;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state.hasAudioInput && analyser) {
    analyser.getByteFrequencyData(state.audioData);
    const barWidth = canvas.width / audioData.length;

    for (let x = 0; x < canvas.width; x++) {
      for (let y = 0; y < canvas.height; y++) {
        const intensity = audioData[x % audioData.length] / 255;
        if (pattern[x] && pattern[x][y]) {
          ctx.fillStyle = palette[Math.floor(intensity * (palette.length - 1))];
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  } else {
    renderDefaultVisualization();
  }
}

function renderFrame() {
  if (isPaused) return;
  renderPixelArt();
  animationFrameId = requestAnimationFrame(renderFrame);
}

// Ensure the canvas is not blank on load
document.addEventListener('DOMContentLoaded', () => {
  initializeAudio();
  resetPattern(); // Ensure something is drawn immediately
});