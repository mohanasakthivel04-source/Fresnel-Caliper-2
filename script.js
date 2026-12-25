(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const startButton = document.getElementById("startButton");
  const startScreen = document.getElementById("startScreen");
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingTrack = document.querySelector(".loading-track");
  const loadingProgress = document.getElementById("loadingProgress");
  const loadingPercent = document.getElementById("loadingPercent");
  const loadingMessage = document.getElementById("loadingMessage");

  if (
    !(canvas instanceof HTMLCanvasElement) ||
    !(startButton instanceof HTMLButtonElement) ||
    !(startScreen instanceof HTMLElement) ||
    !(loadingScreen instanceof HTMLElement) ||
    !(loadingTrack instanceof HTMLElement) ||
    !(loadingProgress instanceof HTMLElement) ||
    !(loadingPercent instanceof HTMLElement) ||
    !(loadingMessage instanceof HTMLElement)
  ) {
    throw new Error("Fresnel Caliper could not initialize its game interface.");
  }

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Fresnel Caliper could not create a 2D canvas context.");
  }

  const GAME_STATE = Object.freeze({
    LOADING: "loading",
    MENU: "menu",
    PLAYING: "playing",
  });

  let gameState = GAME_STATE.LOADING;
  let loadingValue = 0;
  let loadingTimer;

  function drawScene() {
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);

    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#123b54");
    sky.addColorStop(0.66, "#0b2d45");
    sky.addColorStop(1, "#092238");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    context.fillStyle = "#173f50";
    context.beginPath();
    context.moveTo(0, height * 0.73);
    context.quadraticCurveTo(width * 0.25, height * 0.66, width * 0.5, height * 0.74);
    context.quadraticCurveTo(width * 0.76, height * 0.82, width, height * 0.71);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    context.fill();

    drawLighthouse();

    if (gameState === GAME_STATE.PLAYING) {
      drawWelcomeMessage();
    }
  }

  function drawLighthouse() {
    const towerX = canvas.width * 0.78;
    const lampY = canvas.height * 0.36;

    context.fillStyle = "rgb(237 199 119 / 12%)";
    context.beginPath();
    context.moveTo(towerX, lampY);
    context.lineTo(canvas.width * 0.36, canvas.height * 0.2);
    context.lineTo(canvas.width * 0.55, canvas.height * 0.5);
    context.closePath();
    context.fill();

    context.fillStyle = "#f0e7d2";
    context.beginPath();
    context.moveTo(towerX - 30, canvas.height * 0.72);
    context.lineTo(towerX - 19, canvas.height * 0.4);
    context.lineTo(towerX + 19, canvas.height * 0.4);
    context.lineTo(towerX + 30, canvas.height * 0.72);
    context.closePath();
    context.fill();

    context.fillStyle = "#b76555";
    context.fillRect(towerX - 25, canvas.height * 0.53, 50, 12);
    context.fillRect(towerX - 28, canvas.height * 0.65, 56, 12);
    context.fillStyle = "#102b3d";
    context.fillRect(towerX - 5, canvas.height * 0.59, 10, 21);

    context.fillStyle = "#edc777";
    context.fillRect(towerX - 23, canvas.height * 0.34, 46, 8);
    context.fillStyle = "#f5e3ad";
    context.fillRect(towerX - 15, canvas.height * 0.29, 30, 14);
    context.fillStyle = "#b76555";
    context.beginPath();
    context.moveTo(towerX - 22, canvas.height * 0.29);
    context.lineTo(towerX, canvas.height * 0.24);
    context.lineTo(towerX + 22, canvas.height * 0.29);
    context.closePath();
    context.fill();
  }

  function drawWelcomeMessage() {
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#edc777";
    context.font = "600 42px Georgia, 'Times New Roman', serif";
    context.fillText("Game Started!", canvas.width / 2, canvas.height / 2);
  }

  function updateLoadingProgress() {
    loadingValue = Math.min(loadingValue + 4, 100);
    loadingProgress.style.width = `${loadingValue}%`;
    loadingPercent.textContent = `${loadingValue}%`;
    loadingTrack.setAttribute("aria-valuenow", String(loadingValue));

    if (loadingValue === 100) {
      window.clearInterval(loadingTimer);
      gameState = GAME_STATE.MENU;
      loadingMessage.textContent = "The coast is ready.";
      loadingScreen.hidden = true;
      startButton.hidden = false;
      drawScene();
    }
  }

  function startGame() {
    if (gameState !== GAME_STATE.MENU) {
      return;
    }

    gameState = GAME_STATE.PLAYING;
    startButton.hidden = true;
    startScreen.hidden = true;
    drawScene();
  }

  startButton.addEventListener("click", startGame);

  drawScene();
  loadingTimer = window.setInterval(updateLoadingProgress, 60);
})();