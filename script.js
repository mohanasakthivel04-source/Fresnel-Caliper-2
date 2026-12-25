(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const hud = document.querySelector(".hud");
  const startButton = document.getElementById("startButton");
  const startScreen = document.getElementById("startScreen");
  const pauseButton = document.getElementById("pauseButton");
  const trainingPanel = document.getElementById("trainingPanel");
  const trainingEyebrow = document.getElementById("trainingEyebrow");
  const trainingTitle = document.getElementById("trainingTitle");
  const trainingObjective = document.getElementById("trainingObjective");
  const partIdentityLabel = document.getElementById("partIdentityLabel");
  const partCounter = document.getElementById("partCounter");
  const partShapeLabel = document.getElementById("partShapeLabel");
  const polarityPanel = document.getElementById("polarityPanel");
  const polarityDifficulty = document.getElementById("polarityDifficulty");
  const polarityInstructions = document.getElementById("polarityInstructions");
  const assemblyStatus = document.getElementById("assemblyStatus");
  const assemblyProgressLabel = document.getElementById("assemblyProgressLabel");
  const assemblyRequirements = document.getElementById("assemblyRequirements");
  const fogIndicator = document.getElementById("fogIndicator");
  const fogIndicatorLabel = document.getElementById("fogIndicatorLabel");
  const fogStatus = document.getElementById("fogStatus");
  const fogIntensityValue = document.getElementById("fogIntensityValue");
  const fogMeter = document.getElementById("fogMeter");
  const fogMeterFill = document.getElementById("fogMeterFill");
  const polarityTray = document.getElementById("polarityTray");
  const pairSelectionStatus = document.getElementById("pairSelectionStatus");
  const completedBridges = document.getElementById("completedBridges");
  const bridgeVisual = document.getElementById("bridgeVisual");
  const bridgeLeft = document.getElementById("bridgeLeft");
  const bridgeJoint = document.getElementById("bridgeJoint");
  const bridgeRight = document.getElementById("bridgeRight");
  const pairBlocksButton = document.getElementById("pairBlocksButton");
  const caliperHelp = document.getElementById("caliperHelp");
  const targetWidthDisplay = document.getElementById("targetWidth");
  const measuredWidthDisplay = document.getElementById("measuredWidth");
  const trainingFeedback = document.getElementById("trainingFeedback");
  const measurementResult = document.getElementById("measurementResult");
  const resultOutcome = document.getElementById("resultOutcome");
  const resultTarget = document.getElementById("resultTarget");
  const resultMeasured = document.getElementById("resultMeasured");
  const resultTolerance = document.getElementById("resultTolerance");
  const jawDecreaseButton = document.getElementById("jawDecrease");
  const jawIncreaseButton = document.getElementById("jawIncrease");
  const submitMeasurementButton = document.getElementById("submitMeasurement");
  const levelIntroScreen = document.getElementById("levelIntroScreen");
  const beginLevelThreeButton = document.getElementById("beginLevelThreeButton");
  const levelFourIntroScreen = document.getElementById("levelFourIntroScreen");
  const beginLevelFourButton = document.getElementById("beginLevelFourButton");
  const levelFiveIntroScreen = document.getElementById("levelFiveIntroScreen");
  const beginLevelFiveButton = document.getElementById("beginLevelFiveButton");
  const completionScreen = document.getElementById("completionScreen");
  const beaconActivation = document.getElementById("beaconActivation");
  const completionTitle = document.getElementById("completionTitle");
  const finalScoreDisplay = document.getElementById("finalScore");
  const completionProgress = document.getElementById("completionProgress");
  const completionProgressTrack = document.getElementById("completionProgressTrack");
  const completionProgressBar = document.getElementById("completionProgressBar");
  const continueMessage = document.getElementById("continueMessage");
  const continueButton = document.getElementById("continueButton");
  const completionEyebrow = document.getElementById("completionEyebrow");
  const completionCopy = document.getElementById("completionCopy");
  const soundToggleButton = document.getElementById("soundToggleButton");
  const touchControls = document.getElementById("touchControls");
  const movementButtons = Array.from(document.querySelectorAll(".move-button"));
  const gameStatus = document.getElementById("gameStatus");
  const levelValue = document.getElementById("levelValue");
  const scoreValue = document.getElementById("scoreValue");
  const timerValue = document.getElementById("timerValue");
  const livesDisplay = document.getElementById("livesDisplay");
  const missionName = document.getElementById("missionName");
  const progressPercent = document.getElementById("progressPercent");
  const levelProgress = document.getElementById("levelProgress");
  const levelProgressBar = document.getElementById("levelProgressBar");
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingTrack = document.querySelector(".loading-track");
  const loadingProgress = document.getElementById("loadingProgress");
  const loadingPercent = document.getElementById("loadingPercent");
  const loadingMessage = document.getElementById("loadingMessage");

  if (
    !(canvas instanceof HTMLCanvasElement) ||
    !(hud instanceof HTMLElement) ||
    !(startButton instanceof HTMLButtonElement) ||
    !(startScreen instanceof HTMLElement) ||
    !(pauseButton instanceof HTMLButtonElement) ||
    !(trainingPanel instanceof HTMLElement) ||
    !(trainingEyebrow instanceof HTMLElement) ||
    !(trainingTitle instanceof HTMLElement) ||
    !(trainingObjective instanceof HTMLElement) ||
    !(partIdentityLabel instanceof HTMLElement) ||
    !(partCounter instanceof HTMLElement) ||
    !(partShapeLabel instanceof HTMLElement) ||
    !(polarityPanel instanceof HTMLElement) ||
    !(polarityDifficulty instanceof HTMLElement) ||
    !(polarityInstructions instanceof HTMLElement) ||
    !(assemblyStatus instanceof HTMLElement) ||
    !(assemblyProgressLabel instanceof HTMLElement) ||
    !(assemblyRequirements instanceof HTMLElement) ||
    !(fogIndicator instanceof HTMLElement) ||
    !(fogIndicatorLabel instanceof HTMLElement) ||
    !(fogStatus instanceof HTMLElement) ||
    !(fogIntensityValue instanceof HTMLElement) ||
    !(fogMeter instanceof HTMLElement) ||
    !(fogMeterFill instanceof HTMLElement) ||
    !(polarityTray instanceof HTMLElement) ||
    !(pairSelectionStatus instanceof HTMLElement) ||
    !(completedBridges instanceof HTMLElement) ||
    !(bridgeVisual instanceof HTMLElement) ||
    !(bridgeLeft instanceof HTMLElement) ||
    !(bridgeJoint instanceof HTMLElement) ||
    !(bridgeRight instanceof HTMLElement) ||
    !(pairBlocksButton instanceof HTMLButtonElement) ||
    !(caliperHelp instanceof HTMLElement) ||
    !(targetWidthDisplay instanceof HTMLElement) ||
    !(measuredWidthDisplay instanceof HTMLElement) ||
    !(trainingFeedback instanceof HTMLElement) ||
    !(measurementResult instanceof HTMLElement) ||
    !(resultOutcome instanceof HTMLElement) ||
    !(resultTarget instanceof HTMLElement) ||
    !(resultMeasured instanceof HTMLElement) ||
    !(resultTolerance instanceof HTMLElement) ||
    !(jawDecreaseButton instanceof HTMLButtonElement) ||
    !(jawIncreaseButton instanceof HTMLButtonElement) ||
    !(submitMeasurementButton instanceof HTMLButtonElement) ||
    !(levelIntroScreen instanceof HTMLElement) ||
    !(beginLevelThreeButton instanceof HTMLButtonElement) ||
    !(levelFourIntroScreen instanceof HTMLElement) ||
    !(beginLevelFourButton instanceof HTMLButtonElement) ||
    !(levelFiveIntroScreen instanceof HTMLElement) ||
    !(beginLevelFiveButton instanceof HTMLButtonElement) ||
    !(completionScreen instanceof HTMLElement) ||
    !(beaconActivation instanceof HTMLElement) ||
    !(completionTitle instanceof HTMLElement) ||
    !(finalScoreDisplay instanceof HTMLElement) ||
    !(completionProgress instanceof HTMLElement) ||
    !(completionProgressTrack instanceof HTMLElement) ||
    !(completionProgressBar instanceof HTMLElement) ||
    !(continueMessage instanceof HTMLElement) ||
    !(continueButton instanceof HTMLButtonElement) ||
    !(completionEyebrow instanceof HTMLElement) ||
    !(completionCopy instanceof HTMLElement) ||
    !(soundToggleButton instanceof HTMLButtonElement) ||
    !(touchControls instanceof HTMLElement) ||
    movementButtons.length !== 2 ||
    movementButtons.some(
      (button) =>
        !(button instanceof HTMLButtonElement) ||
        !["left", "right"].includes(button.dataset.direction),
    ) ||
    !(gameStatus instanceof HTMLElement) ||
    !(levelValue instanceof HTMLElement) ||
    !(scoreValue instanceof HTMLElement) ||
    !(timerValue instanceof HTMLElement) ||
    !(livesDisplay instanceof HTMLElement) ||
    !(missionName instanceof HTMLElement) ||
    !(progressPercent instanceof HTMLElement) ||
    !(levelProgress instanceof HTMLElement) ||
    !(levelProgressBar instanceof HTMLElement) ||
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
    PAUSED: "paused",
    LEVEL_COMPLETE: "levelComplete",
    GAME_OVER: "gameOver",
  });

  let gameState = GAME_STATE.LOADING;
  let loadingValue = 0;
  let currentLevel = 1;
  let score = 0;
  let remainingSeconds = 120;
  let playerLives = 3;
  let levelProgressPercent = 0;
  let loadingTimer;
  let countdownTimer = null;
  let previousAnimationTime = null;
  let animationTime = 0;
  let fogStartTime = 0;
  let lastFogMode = false;
  let lastFogPercentBucket = -1;
  let lastFogSeverity = "clear";
  let pausedLevelThreeTransitions = [];
  let lastSubmissionTime = Number.NEGATIVE_INFINITY;
  let lastSubmission = null;
  let audioContext = null;
  let audioTransitionPromise = null;
  let soundEnabled = true;
  const activeSoundNodes = new Set();
  const audioReadyCallbacks = new Set();
  const pressedKeys = new Set();
  const mobileInputs = new Map();
  const MOVEMENT_KEYS = new Set(["arrowleft", "arrowright", "a", "d"]);
  const JAW_CLOSE_KEYS = new Set(["w", "arrowup"]);
  const JAW_OPEN_KEYS = new Set(["s", "arrowdown"]);
  const SUBMIT_KEYS = new Set(["enter", " "]);

  const CANVAS_WIDTH = canvas.width;
  const CANVAS_HEIGHT = canvas.height;
  const HORIZON_Y = CANVAS_HEIGHT * 0.64;
  const LIGHTHOUSE_X = CANVAS_WIDTH * 0.77;
  const LANTERN_Y = CANVAS_HEIGHT * 0.235;
  const BEAM_LENGTH = CANVAS_WIDTH * 0.78;
  const MEASUREMENT_TOLERANCE_MM = 0.5;
  const JAW_ADJUSTMENT_STEP_MM = 0.5;
  const SUBMISSION_REPEAT_WINDOW_MS = 200;
  const CALIPER_MIN_WIDTH_MM = 0.5;
  const CALIPER_MAX_WIDTH_MM = 30;
  const CALIPER_PIXELS_PER_MM = 15;
  const CALIPER_CENTER_X = CANVAS_WIDTH / 2;
  const CALIPER_SCALE_START_X = CALIPER_CENTER_X - (CALIPER_MAX_WIDTH_MM * CALIPER_PIXELS_PER_MM) / 2;
  const CALIPER_SCALE_Y = 218;
  const trainingParts = [
    { widthMm: 12, color: "#4b9da6", shape: "cylinder", label: "Fluted glass cylinder" },
    { widthMm: 18.5, color: "#65869a", shape: "triangle", label: "Triangular prism" },
    { widthMm: 25, color: "#b17a54", shape: "hexagon", label: "Hexagonal prism" },
  ];
  const level3Objectives = [
    {
      widthMm: 13.5,
      toleranceMm: 0.5,
      color: "#63a8a9",
      shape: "cylinder",
      label: "Harbor-glass cylinder",
    },
    {
      widthMm: 21,
      toleranceMm: 0.4,
      color: "#7795ad",
      shape: "triangle",
      label: "Fog-bell prism",
    },
    {
      widthMm: 27.5,
      toleranceMm: 0.3,
      color: "#b78359",
      shape: "hexagon",
      label: "Stormlight prism",
    },
  ];
  const polarityObjectives = [
    {
      title: "Tidegate Span",
      difficulty: "Foundation · choose two opposing fields.",
      blocks: [
        { id: "beacon", polarity: "positive", widthMm: 10, shape: "hexagon", label: "Beacon stone" },
        { id: "tideglass", polarity: "negative", widthMm: 10.5, shape: "cylinder", label: "Tideglass prism" },
        { id: "shoal", polarity: "positive", widthMm: 14, shape: "triangle", label: "Shoal block" },
      ],
    },
    {
      title: "Crosswind Span",
      difficulty: "Crosswind · block widths are offset.",
      blocks: [
        { id: "anchor", polarity: "negative", widthMm: 15.5, shape: "hexagon", label: "Anchor prism" },
        { id: "signal", polarity: "positive", widthMm: 17, shape: "triangle", label: "Signal prism" },
        { id: "breakwater", polarity: "negative", widthMm: 13.5, shape: "cylinder", label: "Breakwater stone" },
      ],
    },
    {
      title: "Stormbreak Crossing",
      difficulty: "Stormbreak · compare close-width decoys.",
      blocks: [
        { id: "lighthouse", polarity: "positive", widthMm: 22, shape: "hexagon", label: "Lighthouse prism" },
        { id: "deepwater", polarity: "negative", widthMm: 24.5, shape: "cylinder", label: "Deepwater stone" },
        { id: "shoalcrest", polarity: "positive", widthMm: 22.5, shape: "triangle", label: "Shoalcrest block" },
      ],
    },
  ];
  const levelFourAssemblies = [
    {
      title: "Harbor Arch",
      difficulty: "Harbor alignment · identify each marked partner before locking.",
      blocks: [
        { id: "harbor-crown", polarity: "positive", widthMm: 8.5, toleranceMm: 0.3, link: 1, shape: "hexagon", label: "Harbor crown" },
        { id: "harbor-pier", polarity: "negative", widthMm: 12.5, toleranceMm: 0.3, link: 1, shape: "cylinder", label: "North pier" },
        { id: "harbor-keystone", polarity: "positive", widthMm: 18, toleranceMm: 0.2, link: 2, shape: "triangle", label: "Keystone prism" },
        { id: "harbor-anchor", polarity: "negative", widthMm: 24, toleranceMm: 0.2, link: 2, shape: "hexagon", label: "Anchor stone" },
      ],
    },
    {
      title: "Crosscurrent Span",
      difficulty: "Crosscurrent · exact-match every prism before pairing.",
      blocks: [
        { id: "current-flare", polarity: "positive", widthMm: 10.5, toleranceMm: 0.2, link: 1, shape: "triangle", label: "Flare prism" },
        { id: "current-buttress", polarity: "negative", widthMm: 15, toleranceMm: 0.2, link: 1, shape: "hexagon", label: "Sea buttress" },
        { id: "current-lantern", polarity: "positive", widthMm: 21.5, toleranceMm: 0.2, link: 2, shape: "cylinder", label: "Lantern glass" },
        { id: "current-breaker", polarity: "negative", widthMm: 27, toleranceMm: 0.2, link: 2, shape: "triangle", label: "Breaker prism" },
      ],
    },
    {
      title: "Stormlight Causeway",
      difficulty: "Stormlight · final ±0.1 mm readings and strict partner links.",
      blocks: [
        { id: "storm-signal", polarity: "positive", widthMm: 11, toleranceMm: 0.1, link: 1, shape: "hexagon", label: "Signal stone" },
        { id: "storm-gate", polarity: "negative", widthMm: 16.5, toleranceMm: 0.1, link: 1, shape: "triangle", label: "Gate prism" },
        { id: "storm-glass", polarity: "positive", widthMm: 22, toleranceMm: 0.1, link: 2, shape: "cylinder", label: "Storm glass" },
        { id: "storm-shoal", polarity: "negative", widthMm: 28.5, toleranceMm: 0.1, link: 2, shape: "hexagon", label: "Shoal anchor" },
      ],
    },
  ];
  const LEVEL_FOUR_ASSEMBLY_TINTS = [
    { positive: "#3fa99a", negative: "#c67a50" },
    { positive: "#579bc9", negative: "#c97858" },
    { positive: "#9a7ac6", negative: "#d2a34f" },
  ];
  const levelFiveAssemblies = [
    {
      title: "Lantern Gate",
      difficulty: "Foundation · calibrate the first beacon lens.",
      blocks: [
        { id: "final-lantern-glass", polarity: "positive", widthMm: 9.5, toleranceMm: 0.3, link: 1, partnerId: "final-breakwater-key", shape: "cylinder", label: "Lantern glass" },
        { id: "final-breakwater-key", polarity: "negative", widthMm: 14, toleranceMm: 0.3, link: 1, partnerId: "final-lantern-glass", shape: "hexagon", label: "Breakwater key" },
        { id: "final-gate-decoy", polarity: "positive", widthMm: 12, toleranceMm: 0.3, link: 2, shape: "triangle", label: "Gate decoy" },
      ],
    },
    {
      title: "Tideglass Span",
      difficulty: "Crosscurrent · match the narrow prism under moving fog.",
      blocks: [
        { id: "final-tideglass", polarity: "negative", widthMm: 11, toleranceMm: 0.25, link: 1, partnerId: "final-signal-crown", shape: "triangle", label: "Tideglass shard" },
        { id: "final-signal-crown", polarity: "positive", widthMm: 18.5, toleranceMm: 0.25, link: 1, partnerId: "final-tideglass", shape: "hexagon", label: "Signal crown" },
        { id: "final-current-decoy", polarity: "negative", widthMm: 16.5, toleranceMm: 0.25, link: 2, shape: "cylinder", label: "Current decoy" },
      ],
    },
    {
      title: "Stormglass Arch",
      difficulty: "Stormglass · tighten alignment through denser sea fog.",
      blocks: [
        { id: "final-storm-eye", polarity: "positive", widthMm: 13.5, toleranceMm: 0.2, link: 1, partnerId: "final-reef-pillar", shape: "hexagon", label: "Storm eye" },
        { id: "final-reef-pillar", polarity: "negative", widthMm: 20, toleranceMm: 0.2, link: 1, partnerId: "final-storm-eye", shape: "cylinder", label: "Reef pillar" },
        { id: "final-storm-decoy", polarity: "positive", widthMm: 18, toleranceMm: 0.2, link: 2, shape: "triangle", label: "Storm decoy" },
      ],
    },
    {
      title: "Moonwake Causeway",
      difficulty: "Moonwake · keep both vernier readings inside ±0.15 mm.",
      blocks: [
        { id: "final-moon-prism", polarity: "negative", widthMm: 16, toleranceMm: 0.15, link: 1, partnerId: "final-wake-keystone", shape: "cylinder", label: "Moon prism" },
        { id: "final-wake-keystone", polarity: "positive", widthMm: 23.5, toleranceMm: 0.15, link: 1, partnerId: "final-moon-prism", shape: "triangle", label: "Wake keystone" },
        { id: "final-moon-decoy", polarity: "negative", widthMm: 21, toleranceMm: 0.15, link: 2, shape: "hexagon", label: "Moonwake decoy" },
      ],
    },
    {
      title: "Beacon Crown",
      difficulty: "Beacon crown · precise final-stage alignment.",
      blocks: [
        { id: "final-beacon-heart", polarity: "positive", widthMm: 19, toleranceMm: 0.1, link: 1, partnerId: "final-deep-anchor", shape: "triangle", label: "Beacon heart" },
        { id: "final-deep-anchor", polarity: "negative", widthMm: 25.5, toleranceMm: 0.1, link: 1, partnerId: "final-beacon-heart", shape: "hexagon", label: "Deep anchor" },
        { id: "final-crown-decoy", polarity: "positive", widthMm: 23, toleranceMm: 0.1, link: 2, shape: "cylinder", label: "Crown decoy" },
      ],
    },
    {
      title: "Fresnel Heart",
      difficulty: "Fresnel heart · final ±0.05 mm calibration.",
      blocks: [
        { id: "final-fresnel-core", polarity: "negative", widthMm: 22, toleranceMm: 0.05, link: 1, partnerId: "final-lighthouse-key", shape: "hexagon", label: "Fresnel core" },
        { id: "final-lighthouse-key", polarity: "positive", widthMm: 28.5, toleranceMm: 0.05, link: 1, partnerId: "final-fresnel-core", shape: "cylinder", label: "Lighthouse key" },
        { id: "final-heart-decoy", polarity: "negative", widthMm: 26, toleranceMm: 0.05, link: 2, shape: "triangle", label: "Heart decoy" },
      ],
    },
  ];
  const LEVEL_FIVE_ASSEMBLY_TINTS = [
    { positive: "#55b7a3", negative: "#c88059" },
    { positive: "#6ba8d2", negative: "#b876a3" },
    { positive: "#d2ac5d", negative: "#5d9bb7" },
    { positive: "#a58bd1", negative: "#d47e64" },
    { positive: "#63bd82", negative: "#d2a34f" },
    { positive: "#e0bd67", negative: "#778ec8" },
  ];
  const LEVEL_FOUR_CONNECTIONS_PER_ASSEMBLY = 2;
  const level3SeaFogLayers = [
    {
      y: 245,
      width: 640,
      height: 78,
      speed: 34,
      opacity: 0.28,
      amplitude: 10,
      frequency: 0.014,
      phase: 850,
      wavePhase: 0.9,
      depth: 1,
    },
    {
      y: 272,
      width: 540,
      height: 66,
      speed: -48,
      opacity: 0.25,
      amplitude: 8,
      frequency: 0.019,
      phase: 1450,
      wavePhase: 2.1,
      depth: 0.84,
    },
    {
      y: 296,
      width: 440,
      height: 58,
      speed: 58,
      opacity: 0.22,
      amplitude: 7,
      frequency: 0.024,
      phase: 620,
      wavePhase: 3.3,
      depth: 0.7,
    },
    {
      y: 260,
      width: 500,
      height: 52,
      speed: -26,
      opacity: 0.19,
      amplitude: 6,
      frequency: 0.027,
      phase: 1160,
      wavePhase: 4.1,
      depth: 0.9,
    },
  ];
  let currentPartIndex = 0;
  const completedLevel3Objectives = new Set();
  let partTransitioning = false;
  let level2ObjectiveIndex = 0;
  let level4AssemblyIndex = 0;
  let level4ConnectionsInAssembly = 0;
  let level5AssemblyIndex = 0;
  let levelFiveCompleted = false;
  let restartPending = false;
  const completedPolarityObjectives = new Set();
  const completedLevelFourConnections = new Set();
  const connectedLevelFourBlockIds = new Set();
  const completedLevelFiveConnections = new Set();
  const connectedLevelFiveBlockIds = new Set();
  let selectedPolarityBlockIds = [];
  let measuredPolarityBlockIds = new Set();
  let activePolarityBlockId = null;
  let polarityBridgeAnimating = false;
  let rejectedPolarityPairKey = null;
  let jawOpeningMm = trainingParts[0].widthMm + 1.5;
  let renderedJawOpeningMm = jawOpeningMm;
  let partArrivalProgress = 1;
  const player = {
    x: CANVAS_WIDTH * 0.65,
    groundY: CANVAS_HEIGHT * 0.77,
    facing: 1,
    walking: false,
    walkCycle: 0,
    idleTime: 0,
  };
  const collectible = {
    x: CANVAS_WIDTH * 0.71,
    y: player.groundY - 25,
    width: 20,
    height: 24,
    collected: false,
  };
  const collectibleGlow = context.createRadialGradient(
    collectible.x + collectible.width / 2,
    collectible.y + collectible.height / 2,
    2,
    collectible.x + collectible.width / 2,
    collectible.y + collectible.height / 2,
    26,
  );
  collectibleGlow.addColorStop(0, "rgb(255 222 134 / 34%)");
  collectibleGlow.addColorStop(1, "rgb(255 222 134 / 0%)");

  const skyGradient = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  skyGradient.addColorStop(0, "#061327");
  skyGradient.addColorStop(0.55, "#102b49");
  skyGradient.addColorStop(1, "#31536b");

  const oceanGradient = context.createLinearGradient(0, HORIZON_Y, 0, CANVAS_HEIGHT);
  oceanGradient.addColorStop(0, "#14506b");
  oceanGradient.addColorStop(0.52, "#0a344f");
  oceanGradient.addColorStop(1, "#061d33");

  const moon = {
    x: CANVAS_WIDTH * 0.18,
    y: CANVAS_HEIGHT * 0.2,
    radius: 25,
  };
  const moonGlow = context.createRadialGradient(
    moon.x,
    moon.y,
    moon.radius * 0.4,
    moon.x,
    moon.y,
    105,
  );
  moonGlow.addColorStop(0, "rgb(225 235 237 / 22%)");
  moonGlow.addColorStop(1, "rgb(225 235 237 / 0%)");

  const beaconGlow = context.createRadialGradient(
    LIGHTHOUSE_X,
    LANTERN_Y,
    2,
    LIGHTHOUSE_X,
    LANTERN_Y,
    55,
  );
  beaconGlow.addColorStop(0, "rgb(255 225 153 / 92%)");
  beaconGlow.addColorStop(0.18, "rgb(255 206 103 / 42%)");
  beaconGlow.addColorStop(1, "rgb(255 206 103 / 0%)");

  const caliperRailGradient = context.createLinearGradient(
    0,
    CALIPER_SCALE_Y - 4,
    0,
    CALIPER_SCALE_Y + 7,
  );
  caliperRailGradient.addColorStop(0, "#657982");
  caliperRailGradient.addColorStop(0.22, "#e6ece1");
  caliperRailGradient.addColorStop(0.48, "#84979a");
  caliperRailGradient.addColorStop(0.72, "#d9e0d7");
  caliperRailGradient.addColorStop(1, "#53666f");

  const vernierScaleGradient = context.createLinearGradient(
    0,
    CALIPER_SCALE_Y + 22,
    0,
    CALIPER_SCALE_Y + 31,
  );
  vernierScaleGradient.addColorStop(0, "#dce5dd");
  vernierScaleGradient.addColorStop(0.5, "#71878e");
  vernierScaleGradient.addColorStop(1, "#d2ded8");

  function createStars() {
    let seed = 827;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    return Array.from({ length: 95 }, () => ({
      x: random() * CANVAS_WIDTH,
      y: random() * (HORIZON_Y - 28),
      radius: 0.6 + random() * 1.25,
      phase: random() * Math.PI * 2,
      speed: 0.6 + random() * 1.8,
    }));
  }

  const stars = createStars();
  function createFogParticles() {
    let seed = 314159;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    return Array.from({ length: 48 }, () => ({
      x: random() * CANVAS_WIDTH,
      y: 232 + random() * 94,
      radius: 0.7 + random() * 1.8,
      drift: 8 + random() * 15,
      phase: random() * Math.PI * 2,
      depth: 0.35 + random() * 0.65,
    }));
  }

  const fogParticles = createFogParticles();
  const clouds = [
    { startX: -110, y: 72, scale: 0.72, speed: 8, opacity: 0.13 },
    { startX: 250, y: 116, scale: 0.95, speed: 5, opacity: 0.1 },
    { startX: 620, y: 82, scale: 0.62, speed: 7, opacity: 0.12 },
    { startX: 910, y: 150, scale: 0.78, speed: 4, opacity: 0.09 },
  ];
  const seaFogLayers = [
    {
      y: 250,
      width: 520,
      height: 64,
      speed: 46,
      opacity: 0.2,
      amplitude: 8,
      frequency: 0.017,
      phase: 700,
      wavePhase: 0.4,
    },
    {
      y: 285,
      width: 400,
      height: 46,
      speed: -34,
      opacity: 0.15,
      amplitude: 6,
      frequency: 0.022,
      phase: 1320,
      wavePhase: 1.8,
    },
    {
      y: 271,
      width: 360,
      height: 38,
      speed: 62,
      opacity: 0.12,
      amplitude: 5,
      frequency: 0.026,
      phase: 620,
      wavePhase: 3.2,
    },
  ];
  const FOG_VISIBILITY_THRESHOLD = 0.08;

  function updateSoundToggle() {
    soundToggleButton.textContent = soundEnabled ? "Sound: ON" : "Sound: OFF";
    soundToggleButton.setAttribute("aria-pressed", String(soundEnabled));
    soundToggleButton.setAttribute(
      "aria-label",
      soundEnabled ? "Turn game sound off" : "Turn game sound on",
    );
  }

  function reportAudioFailure(error) {
    soundEnabled = false;
    audioReadyCallbacks.clear();
    soundToggleButton.disabled = true;
    updateSoundToggle();
    setGameStatus("Audio is unavailable; gameplay will continue without sound.");
    console.error("Fresnel Caliper could not start Web Audio.", error);
  }

  function flushAudioReadyCallbacks() {
    if (
      !soundEnabled ||
      !audioContext ||
      audioContext.state !== "running" ||
      gameState === GAME_STATE.PAUSED ||
      gameState === GAME_STATE.GAME_OVER
    ) {
      return;
    }

    const callbacks = Array.from(audioReadyCallbacks);
    audioReadyCallbacks.clear();
    for (const callback of callbacks) {
      callback();
    }
  }

  function synchronizeAudioState() {
    if (!audioContext) {
      return;
    }

    const shouldRun =
      soundEnabled &&
      gameState !== GAME_STATE.PAUSED &&
      gameState !== GAME_STATE.GAME_OVER;

    if (shouldRun && audioContext.state === "running") {
      flushAudioReadyCallbacks();
      return;
    }
    if (!shouldRun && audioContext.state === "suspended") {
      return;
    }
    if (audioTransitionPromise) {
      return;
    }

    try {
      const transitionPromise = shouldRun
        ? audioContext.resume()
        : audioContext.suspend();
      audioTransitionPromise = transitionPromise;
      transitionPromise.then(
        () => {
          if (audioTransitionPromise === transitionPromise) {
            audioTransitionPromise = null;
          }
          const shouldRunNow =
            soundEnabled &&
            gameState !== GAME_STATE.PAUSED &&
            gameState !== GAME_STATE.GAME_OVER;
          if (shouldRunNow && audioContext.state === "running") {
            flushAudioReadyCallbacks();
          } else if (
            (shouldRunNow && audioContext.state !== "running") ||
            (!shouldRunNow && audioContext.state !== "suspended")
          ) {
            synchronizeAudioState();
          }
        },
        (error) => {
          if (audioTransitionPromise === transitionPromise) {
            audioTransitionPromise = null;
          }
          reportAudioFailure(error);
        },
      );
    } catch (error) {
      audioTransitionPromise = null;
      reportAudioFailure(error);
    }
  }

  function activateAudio(onReady) {
    if (
      !soundEnabled ||
      gameState === GAME_STATE.PAUSED ||
      gameState === GAME_STATE.GAME_OVER
    ) {
      return;
    }

    if (!audioContext) {
      const AudioContextConstructor =
        window.AudioContext || window.webkitAudioContext;
      if (typeof AudioContextConstructor !== "function") {
        reportAudioFailure(new Error("Web Audio API is not supported."));
        return;
      }

      try {
        audioContext = new AudioContextConstructor();
      } catch (error) {
        reportAudioFailure(error);
        return;
      }
    }

    if (onReady) {
      audioReadyCallbacks.add(onReady);
    }

    synchronizeAudioState();
  }

  function pauseAudio() {
    if (!audioContext) {
      return;
    }

    const now = audioContext.currentTime;
    for (const soundNode of activeSoundNodes) {
      soundNode.envelope.gain.cancelScheduledValues(now);
      soundNode.envelope.gain.setTargetAtTime(0.0001, now, 0.006);
    }
    activeSoundNodes.clear();
    audioReadyCallbacks.clear();

    synchronizeAudioState();
  }

  function playTone(startFrequency, endFrequency, duration, delay, volume, type) {
    if (
      !soundEnabled ||
      !audioContext ||
      audioContext.state !== "running" ||
      (gameState !== GAME_STATE.PLAYING &&
        gameState !== GAME_STATE.LEVEL_COMPLETE)
    ) {
      return;
    }

    const startTime = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    const soundNode = { oscillator, envelope };

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(startFrequency, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      endFrequency,
      startTime + duration,
    );
    envelope.gain.setValueAtTime(0.0001, startTime);
    envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.025);
    envelope.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + duration,
    );
    oscillator.connect(envelope);
    envelope.connect(audioContext.destination);
    activeSoundNodes.add(soundNode);
    oscillator.onended = () => activeSoundNodes.delete(soundNode);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  }

  function playPartArrivalSound(delay = 0) {
    playTone(587.33, 739.99, 0.14, delay, 0.035, "sine");
    playTone(783.99, 987.77, 0.18, delay + 0.08, 0.028, "sine");
  }

  function playSuccessSound() {
    playTone(523.25, 659.25, 0.14, 0, 0.04, "triangle");
    playTone(659.25, 783.99, 0.17, 0.075, 0.035, "sine");
    playTone(783.99, 1046.5, 0.22, 0.15, 0.03, "sine");
  }

  function playErrorSound() {
    playTone(329.63, 246.94, 0.2, 0, 0.026, "sine");
  }

  function playLevelCompletionSound() {
    playTone(392, 523.25, 0.28, 0.4, 0.035, "sine");
    playTone(523.25, 659.25, 0.32, 0.52, 0.032, "sine");
    playTone(659.25, 783.99, 0.42, 0.64, 0.028, "triangle");
  }

  function renderTimer() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    timerValue.textContent = formattedTime;
    timerValue.setAttribute("aria-label", `${minutes} minutes ${seconds} seconds remaining`);
  }

  function renderScore() {
    scoreValue.textContent = String(score);
  }

  function updateLives(nextLives) {
    playerLives = Math.max(0, Math.min(3, Math.floor(nextLives)));
    livesDisplay.replaceChildren();
    livesDisplay.setAttribute(
      "aria-label",
      `${playerLives} ${playerLives === 1 ? "life" : "lives"} remaining`,
    );

    for (let index = 0; index < playerLives; index += 1) {
      const heart = document.createElement("span");
      heart.className = "life-heart";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = "♥";
      livesDisplay.append(heart);
    }
  }

  function updateLevelProgress(percent) {
    levelProgressPercent =
      Math.round(Math.min(100, Math.max(0, percent)) * 10) / 10;
    levelProgressBar.style.width = `${levelProgressPercent}%`;
    progressPercent.textContent = `${levelProgressPercent}%`;
    levelProgress.setAttribute("aria-valuenow", String(levelProgressPercent));
    levelProgress.classList.toggle("is-level-three", currentLevel === 3);
    levelProgress.classList.toggle("is-level-four", currentLevel === 4);
    levelProgress.classList.toggle("is-level-five", currentLevel === 5);
  }

  function getCurrentTrainingPart() {
    const objectives =
      currentLevel === 3 ? level3Objectives : trainingParts;
    return objectives[currentPartIndex] || null;
  }

  function getMeasurementTolerance(part) {
    return Number.isFinite(part.toleranceMm)
      ? part.toleranceMm
      : MEASUREMENT_TOLERANCE_MM;
  }

  function formatToleranceMm(value) {
    return `${Number.isInteger(value * 10) ? value.toFixed(1) : value.toFixed(2)} mm`;
  }

  function isPolarityLevel() {
    return currentLevel === 2 || currentLevel === 4 || currentLevel === 5;
  }

  function getPolarityObjectives() {
    return currentLevel === 5
      ? levelFiveAssemblies
      : currentLevel === 4
        ? levelFourAssemblies
        : polarityObjectives;
  }

  function getCurrentPolarityObjectiveIndex() {
    return currentLevel === 5
      ? level5AssemblyIndex
      : currentLevel === 4
        ? level4AssemblyIndex
        : level2ObjectiveIndex;
  }

  function getConnectionsPerAssembly() {
    return currentLevel === 5 ? 1 : LEVEL_FOUR_CONNECTIONS_PER_ASSEMBLY;
  }

  function getConnectedPolarityBlockIds() {
    return currentLevel === 5
      ? connectedLevelFiveBlockIds
      : connectedLevelFourBlockIds;
  }

  function isAdvancedPolarityBlockConnected(blockId) {
    return (
      (currentLevel === 4 || currentLevel === 5) &&
      getConnectedPolarityBlockIds().has(blockId)
    );
  }

  function getCurrentPolarityObjective() {
    return (
      getPolarityObjectives()[getCurrentPolarityObjectiveIndex()] || null
    );
  }

  function getCompatiblePolarityBlock(block) {
    if ((currentLevel !== 4 && currentLevel !== 5) || !block) {
      return null;
    }

    const objective = getCurrentPolarityObjective();
    return objective
      ? objective.blocks.find(
          (candidate) =>
            candidate.id === block.partnerId ||
            (!block.partnerId &&
              candidate.id !== block.id &&
              candidate.link === block.link),
        ) || null
      : null;
  }

  function getNextLevelFourLink(objective) {
    if (!objective) {
      return null;
    }

    for (let link = 1; link <= getConnectionsPerAssembly(); link += 1) {
      const linkBlocks = objective.blocks.filter(
        (block) => block.link === link,
      );
      if (linkBlocks.some((block) => !isAdvancedPolarityBlockConnected(block.id))) {
        return link;
      }
    }

    return null;
  }

  function getPolarityBlock(blockId) {
    const objective = getCurrentPolarityObjective();
    return objective
      ? objective.blocks.find((block) => block.id === blockId) || null
      : null;
  }

  function getActivePolarityBlock() {
    return activePolarityBlockId
      ? getPolarityBlock(activePolarityBlockId)
      : null;
  }

  function areSelectedPolarityBlocksMeasured() {
    return (
      selectedPolarityBlockIds.length === 2 &&
      selectedPolarityBlockIds.every((blockId) =>
        measuredPolarityBlockIds.has(blockId) &&
        !isAdvancedPolarityBlockConnected(blockId),
      )
    );
  }

  function updatePolarityControls() {
    const canInteract =
      isPolarityLevel() &&
      gameState === GAME_STATE.PLAYING &&
      !polarityBridgeAnimating;
    for (const button of polarityTray.querySelectorAll(".polarity-block-button")) {
      button.disabled =
        !canInteract || isAdvancedPolarityBlockConnected(button.dataset.blockId);
    }
    pairBlocksButton.disabled =
      !canInteract || !areSelectedPolarityBlocksMeasured();
  }

  function renderPolarityTray() {
    const objective = getCurrentPolarityObjective();
    polarityTray.replaceChildren();
    if (!objective) {
      updatePolarityControls();
      return;
    }

    for (const block of objective.blocks) {
      const isSelected = selectedPolarityBlockIds.includes(block.id);
      const isMeasured = measuredPolarityBlockIds.has(block.id);
      const isConnected = isAdvancedPolarityBlockConnected(block.id);
      const isRequired =
        currentLevel === 4 || (currentLevel === 5 && block.link === 1);
      const compatibleBlock = getCompatiblePolarityBlock(block);
      const button = document.createElement("button");
      button.type = "button";
      button.className =
        `polarity-block-button${isMeasured ? " is-measured" : ""}` +
        `${isConnected ? " is-connected" : ""}` +
        `${isRequired ? " is-required" : ""}` +
        `${currentLevel === 5 && !isRequired ? " is-decoy" : ""}`;
      button.dataset.blockId = block.id;
      button.dataset.polarity = block.polarity;
      button.dataset.shape = block.shape;
      if (currentLevel === 4 || currentLevel === 5) {
        button.dataset.link = String(block.link);
      }
      button.setAttribute("aria-pressed", String(isSelected));
      button.setAttribute(
        "aria-label",
        `${block.label}, ${block.polarity} polarity, ${block.widthMm.toFixed(1)} millimeters, ` +
          `${isConnected ? "connected" : isMeasured ? "measured" : "not measured"}` +
        (currentLevel === 5 && !isRequired ? ", decoy block not required for this bridge" : "") +
          (compatibleBlock
            ? `, Link ${block.link} partner: ${compatibleBlock.label}`
            : ""),
      );

      const mark = document.createElement("span");
      mark.className = "polarity-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = block.polarity === "positive" ? "+" : "−";
      const name = document.createElement("span");
      name.className = "polarity-block-name";
      name.textContent = block.label;
      const state = document.createElement("span");
      state.className = "polarity-block-state";
      state.textContent = isConnected
        ? "Connected"
        : currentLevel === 5 && !isRequired
          ? "Decoy · not required"
        : isMeasured
          ? "Measured"
          : "Select to measure";
      button.append(mark, name);
      if (compatibleBlock) {
        const partner = document.createElement("span");
        partner.className = "polarity-block-partner";
        partner.textContent = `Link ${block.link} · ${compatibleBlock.label}`;
        button.append(partner);
      }
      button.append(state);
      polarityTray.append(button);
    }

    updatePolarityControls();
  }

  function renderAssemblyStatus() {
    const isAdvancedAssembly = currentLevel === 4 || currentLevel === 5;
    assemblyStatus.hidden = !isAdvancedAssembly;
    if (!isAdvancedAssembly) {
      return;
    }

    const objectives = getPolarityObjectives();
    const connectedIds = getConnectedPolarityBlockIds();
    const connectionsPerAssembly = getConnectionsPerAssembly();
    const assemblyIndex = Math.min(
      getCurrentPolarityObjectiveIndex(),
      objectives.length - 1,
    );
    const objective = objectives[assemblyIndex];
    const connectedInAssembly = objective.blocks.filter((block) =>
      connectedIds.has(block.id),
    ).length / 2;
    assemblyProgressLabel.textContent =
      `Assembly ${assemblyIndex + 1}: ${connectedInAssembly} / ` +
      `${connectionsPerAssembly} links · ` +
      `${connectedIds.size / 2} / ` +
      `${objectives.length * connectionsPerAssembly} total`;
    assemblyRequirements.replaceChildren();

    for (let link = 1; link <= connectionsPerAssembly; link += 1) {
      const pair = objective.blocks.filter((block) => block.link === link);
      const positive = pair.find((block) => block.polarity === "positive");
      const negative = pair.find((block) => block.polarity === "negative");
      if (!positive || !negative) {
        continue;
      }

      const isConnected =
        connectedIds.has(positive.id) &&
        connectedIds.has(negative.id);
      const card = document.createElement("div");
      card.className = "assembly-requirement";
      card.dataset.state = isConnected ? "connected" : "required";
      card.setAttribute("role", "listitem");
      const title = document.createElement("strong");
      title.textContent = `Link ${link} · ${positive.label} ↔ ${negative.label}`;
      const tolerance = document.createElement("span");
      tolerance.textContent =
        `Measure both within ±${formatToleranceMm(positive.toleranceMm)}`;
      const state = document.createElement("span");
      state.className = "assembly-requirement-state";
      state.textContent = isConnected ? "Connected" : "Required";
      card.append(title, tolerance, state);
      assemblyRequirements.append(card);
    }
  }

  function renderPolaritySelectionStatus() {
    const selectedBlocks = selectedPolarityBlockIds
      .map((blockId) => getPolarityBlock(blockId))
      .filter(Boolean);
    const measuredCount = selectedBlocks.filter((block) =>
      measuredPolarityBlockIds.has(block.id),
    ).length;
    pairSelectionStatus.classList.remove(
      "is-pair-ready",
      "is-pair-rejected",
    );

    if (selectedBlocks.length === 0) {
      pairSelectionStatus.textContent = "Select two blocks from the tray.";
    } else if (selectedBlocks.length === 1) {
      const block = selectedBlocks[0];
      const mark = block.polarity === "positive" ? "+" : "−";
      pairSelectionStatus.textContent =
        `Selected ${mark} ${block.label}. Select one more block.`;
    } else if (measuredCount < 2) {
      pairSelectionStatus.textContent =
        `Selected ${measuredCount} of 2 blocks measured. Use the caliper on each block.`;
    } else {
      const hasOppositePolarities =
        selectedBlocks[0].polarity !== selectedBlocks[1].polarity;
      pairSelectionStatus.textContent = hasOppositePolarities
        ? "Both measurements verified. Opposite polarities are ready to lock."
        : "Same polarity detected. Replace one block before pairing.";
      pairSelectionStatus.classList.add(
        hasOppositePolarities ? "is-pair-ready" : "is-pair-rejected",
      );
    }

    updatePolarityControls();
  }

  function setActivePolarityBlock(blockId) {
    activePolarityBlockId = blockId;
    const block = getActivePolarityBlock();
    if (
      block &&
      !measuredPolarityBlockIds.has(block.id) &&
      !isAdvancedPolarityBlockConnected(block.id)
    ) {
      jawOpeningMm = block.widthMm + 1.5;
      renderedJawOpeningMm = jawOpeningMm;
    }
    measurementResult.hidden = true;
    measurementResult.classList.remove("feedback-success", "feedback-error");
    measuredWidthDisplay.classList.remove("jaw-adjusted");
  }

  function selectPolarityBlock(blockId) {
    if (
      gameState !== GAME_STATE.PLAYING ||
      !isPolarityLevel() ||
      polarityBridgeAnimating ||
      isAdvancedPolarityBlockConnected(blockId)
    ) {
      return;
    }

    const block = getPolarityBlock(blockId);
    if (!block) {
      return;
    }

    rejectedPolarityPairKey = null;
    polarityPanel.classList.remove("is-rejecting");
    for (const trayBlock of polarityTray.querySelectorAll(
      ".polarity-block-button",
    )) {
      trayBlock.classList.remove("is-rejected");
    }

    const selectedIndex = selectedPolarityBlockIds.indexOf(blockId);
    if (selectedIndex >= 0) {
      selectedPolarityBlockIds.splice(selectedIndex, 1);
      if (activePolarityBlockId === blockId) {
        activePolarityBlockId =
          selectedPolarityBlockIds.find(
            (selectedId) => !measuredPolarityBlockIds.has(selectedId),
          ) || null;
        setActivePolarityBlock(activePolarityBlockId);
      }
    } else if (selectedPolarityBlockIds.length < 2) {
      selectedPolarityBlockIds.push(blockId);
      if (!measuredPolarityBlockIds.has(blockId) && !activePolarityBlockId) {
        setActivePolarityBlock(blockId);
      }
    } else {
      pairSelectionStatus.textContent =
        "Choose only two blocks. Deselect one before choosing another.";
      return;
    }

    if (
      !activePolarityBlockId ||
      !selectedPolarityBlockIds.includes(activePolarityBlockId)
    ) {
      const nextBlockId =
        selectedPolarityBlockIds.find(
          (selectedId) => !measuredPolarityBlockIds.has(selectedId),
        ) || null;
      if (nextBlockId !== activePolarityBlockId) {
        setActivePolarityBlock(nextBlockId);
      }
    }

    renderTrainingReadouts();
    renderPolarityTray();
    const selectedButton = Array.from(
      polarityTray.querySelectorAll(".polarity-block-button"),
    ).find((button) => button.dataset.blockId === blockId);
    if (selectedButton) {
      selectedButton.focus({ preventScroll: true });
    }
    setCaliperControlsEnabled(gameState === GAME_STATE.PLAYING);
    renderPolaritySelectionStatus();
  }

  function renderTrainingReadouts() {
    if (isPolarityLevel()) {
      const objective = getCurrentPolarityObjective();
      const block = getActivePolarityBlock();
      const objectiveIndex = getCurrentPolarityObjectiveIndex();
      const objectives = getPolarityObjectives();
      if (!objective) {
        partCounter.textContent = currentLevel === 5
          ? `${completedLevelFiveConnections.size} / ${levelFiveAssemblies.length} final connections complete`
          : currentLevel === 4
            ? `${completedLevelFourConnections.size} / ${levelFourAssemblies.length * LEVEL_FOUR_CONNECTIONS_PER_ASSEMBLY} connections complete`
          : `${objectives.length} / ${objectives.length} bridges complete`;
        partShapeLabel.textContent =
          currentLevel === 5
            ? "The lighthouse beacon is ready"
            : currentLevel === 4
              ? "All prism assemblies stable"
            : "All polarity pairs stable";
        targetWidthDisplay.textContent = "Complete";
        measuredWidthDisplay.textContent = "--";
        return;
      }

      partCounter.textContent = currentLevel === 5
        ? `Final bridge ${objectiveIndex + 1} of ${objectives.length} · ` +
          `${completedLevelFiveConnections.size} of ${objectives.length} connections complete`
        : currentLevel === 4
          ? `Assembly ${objectiveIndex + 1} of ${objectives.length} · ` +
            `${level4ConnectionsInAssembly} of ${LEVEL_FOUR_CONNECTIONS_PER_ASSEMBLY} links complete · ` +
            `Next ${getNextLevelFourLink(objective) ? `Link ${getNextLevelFourLink(objective)}` : "complete"}`
        : `Objective ${objectiveIndex + 1} of ${objectives.length}`;
      partShapeLabel.textContent = block
        ? `${block.polarity === "positive" ? "Positive (+)" : "Negative (−)"} · ${block.label}` +
          (currentLevel === 4 || currentLevel === 5
            ? ` · ±${formatToleranceMm(block.toleranceMm)}`
            : "")
        : "Choose a block";
      targetWidthDisplay.textContent = block
        ? `${block.widthMm.toFixed(1)} mm`
        : selectedPolarityBlockIds.length === 2
          ? "Ready to pair"
          : "Choose block";
      measuredWidthDisplay.textContent = block
        ? `${jawOpeningMm.toFixed(1)} mm`
        : "--";
      return;
    }

    const objectives =
      currentLevel === 3 ? level3Objectives : trainingParts;
    const part = getCurrentTrainingPart();
    if (!part) {
      partCounter.textContent = `${objectives.length} / ${objectives.length} complete`;
      partShapeLabel.textContent =
        currentLevel === 3 ? "Sea Fog Mission complete" : "Training complete";
      targetWidthDisplay.textContent = "Complete";
      measuredWidthDisplay.textContent = "--";
      return;
    }

    partCounter.textContent =
      currentLevel === 3
        ? `Objective ${currentPartIndex + 1} of ${objectives.length}`
        : `Part ${currentPartIndex + 1} of ${objectives.length}`;
    partShapeLabel.textContent =
      currentLevel === 3
        ? `${part.label} · ±${formatToleranceMm(part.toleranceMm)}`
        : part.label;
    targetWidthDisplay.textContent = `${part.widthMm.toFixed(1)} mm`;
    measuredWidthDisplay.textContent = `${jawOpeningMm.toFixed(1)} mm`;
  }

  function replayFeedbackAnimation(element, resultClass) {
    element.classList.remove("feedback-success", "feedback-error");
    void element.offsetWidth;
    element.classList.add(resultClass);
  }

  function showMeasurementResult(
    part,
    measuredWidth,
    isAccurate,
    tolerance = MEASUREMENT_TOLERANCE_MM,
  ) {
    measurementResult.hidden = false;
    resultOutcome.textContent = isAccurate ? "Measurement accepted" : "Outside tolerance";
    resultTarget.textContent = `${part.widthMm.toFixed(1)} mm`;
    resultMeasured.textContent = `${measuredWidth.toFixed(1)} mm`;
    resultTolerance.textContent = `±${formatToleranceMm(tolerance)}`;
    replayFeedbackAnimation(
      measurementResult,
      isAccurate ? "feedback-success" : "feedback-error",
    );
  }

  function setTrainingFeedback(message, isAccurate) {
    trainingFeedback.textContent = message;
    replayFeedbackAnimation(
      trainingFeedback,
      isAccurate ? "feedback-success" : "feedback-error",
    );
  }

  function setCaliperControlsEnabled(enabled) {
    const hasActiveBlock =
      isPolarityLevel()
        ? Boolean(getActivePolarityBlock())
        : Boolean(getCurrentTrainingPart());
    jawDecreaseButton.disabled = !enabled || !hasActiveBlock;
    jawIncreaseButton.disabled = !enabled || !hasActiveBlock;
    submitMeasurementButton.disabled =
      !enabled || !hasActiveBlock || partTransitioning;
    updatePolarityControls();
  }

  function adjustJaws(direction) {
    if (
      gameState !== GAME_STATE.PLAYING ||
      ((currentLevel === 1 || currentLevel === 3) &&
        !getCurrentTrainingPart()) ||
      (isPolarityLevel() && !getActivePolarityBlock())
    ) {
      return;
    }

    const previousWidth = jawOpeningMm;
    const nextWidth = jawOpeningMm + direction * JAW_ADJUSTMENT_STEP_MM;
    jawOpeningMm = Math.max(
      CALIPER_MIN_WIDTH_MM,
      Math.min(CALIPER_MAX_WIDTH_MM, Math.round(nextWidth * 10) / 10),
    );
    if (jawOpeningMm !== previousWidth) {
      lastSubmission = null;
    }
    renderTrainingReadouts();
    measuredWidthDisplay.classList.remove("jaw-adjusted");
    void measuredWidthDisplay.offsetWidth;
    measuredWidthDisplay.classList.add("jaw-adjusted");
  }

  function renderPolarityObjective() {
    const objective = getCurrentPolarityObjective();
    if (!objective) {
      return;
    }

    const firstAvailableBlock = objective.blocks.find(
      (block) => !isAdvancedPolarityBlockConnected(block.id),
    );
    selectedPolarityBlockIds = firstAvailableBlock
      ? [firstAvailableBlock.id]
      : [];
    measuredPolarityBlockIds = new Set();
    activePolarityBlockId = firstAvailableBlock ? firstAvailableBlock.id : null;
    polarityBridgeAnimating = false;
    partTransitioning = false;
    partArrivalProgress = 1;
    const objectiveNumber = getCurrentPolarityObjectiveIndex() + 1;
    if (currentLevel === 4 || currentLevel === 5) {
      polarityPanel.dataset.assembly = String(objectiveNumber);
    } else {
      delete polarityPanel.dataset.assembly;
    }
    rejectedPolarityPairKey = null;
    polarityDifficulty.textContent = currentLevel === 5
      ? `Final bridge ${objectiveNumber} · ${objective.title} — ${objective.difficulty}`
      : currentLevel === 4
        ? `Assembly ${objectiveNumber} · ${objective.title} — ${objective.difficulty}`
        : `Objective ${objectiveNumber} · ${objective.title} — ${objective.difficulty}`;
    if (currentLevel === 4 || currentLevel === 5) {
      const nextLink = getNextLevelFourLink(objective);
      const pair = objective.blocks.filter((block) => block.link === nextLink);
      const positive = pair.find((block) => block.polarity === "positive");
      const negative = pair.find((block) => block.polarity === "negative");
      polarityInstructions.textContent =
        `Measure Link ${nextLink}: ${positive.label} and ${negative.label} ` +
        `within ±${formatToleranceMm(positive.toleranceMm)}, then connect this exact pair.`;
    } else {
      polarityInstructions.textContent =
        "Select two blocks, measure each with the caliper, then join opposite polarities.";
    }
    renderAssemblyStatus();
    bridgeVisual.hidden = true;
    bridgeVisual.classList.remove("is-locking", "is-stable");
    bridgeLeft.removeAttribute("data-polarity");
    bridgeRight.removeAttribute("data-polarity");
    bridgeLeft.textContent = "";
    bridgeRight.textContent = "";
    setActivePolarityBlock(activePolarityBlockId);
    renderTrainingReadouts();
    renderPolarityTray();
    renderPolaritySelectionStatus();
    const activeButton = Array.from(
      polarityTray.querySelectorAll(".polarity-block-button"),
    ).find((button) => button.dataset.blockId === activePolarityBlockId);
    if (activeButton) {
      activeButton.focus({ preventScroll: true });
    }
    setCaliperControlsEnabled(gameState === GAME_STATE.PLAYING);
  }

  function finishLevelFourConnection() {
    const objective = getCurrentPolarityObjective();
    if (!objective || selectedPolarityBlockIds.length !== 2) {
      return;
    }

    const firstBlock = objective.blocks.find(
      (block) => block.id === selectedPolarityBlockIds[0],
    );
    const secondBlock = objective.blocks.find(
      (block) => block.id === selectedPolarityBlockIds[1],
    );
    if (!firstBlock || !secondBlock) {
      return;
    }

    const connectionKey =
      `${level4AssemblyIndex}:${[...selectedPolarityBlockIds].sort().join(":")}`;
    if (completedLevelFourConnections.has(connectionKey)) {
      return;
    }

    completedLevelFourConnections.add(connectionKey);
    for (const blockId of selectedPolarityBlockIds) {
      connectedLevelFourBlockIds.add(blockId);
    }
    renderAssemblyStatus();
    polarityBridgeAnimating = false;
    bridgeVisual.classList.remove("is-locking");
    bridgeVisual.classList.add("is-stable");
    bridgeVisual.setAttribute(
      "aria-label",
      `${bridgeLeft.textContent} and ${bridgeRight.textContent} form a stable bridge`,
    );
    level4ConnectionsInAssembly += 1;
    score += 100;
    renderScore();
    updateLevelProgress(
      (completedLevelFourConnections.size /
        (levelFourAssemblies.length * LEVEL_FOUR_CONNECTIONS_PER_ASSEMBLY)) *
        100,
    );

    const connectionNumber = firstBlock.link;
    const record = document.createElement("span");
    record.className = "bridge-record";
    record.setAttribute("role", "listitem");
    record.dataset.assembly = String(level4AssemblyIndex + 1);
    record.textContent =
      `Assembly ${level4AssemblyIndex + 1} · Link ${connectionNumber}: + ↔ −`;
    record.setAttribute(
      "aria-label",
      `${objective.title}, link ${connectionNumber}: ${firstBlock.label} connected to ${secondBlock.label}`,
    );
    completedBridges.append(record);
    playSuccessSound();

    if (
      level4ConnectionsInAssembly === LEVEL_FOUR_CONNECTIONS_PER_ASSEMBLY
    ) {
      const completedAssembly = objective.title;
      level4AssemblyIndex += 1;
      level4ConnectionsInAssembly = 0;
      if (level4AssemblyIndex === levelFourAssemblies.length) {
        selectedPolarityBlockIds = [];
        measuredPolarityBlockIds = new Set();
        activePolarityBlockId = null;
        polarityDifficulty.textContent = "All three assemblies · six links locked.";
        pairSelectionStatus.classList.remove("is-pair-rejected");
        pairSelectionStatus.classList.add("is-pair-ready");
        pairSelectionStatus.textContent =
          "All six opposite-polarity connections are stable.";
        renderPolarityTray();
        renderTrainingReadouts();
        setTrainingFeedback(
          "All three prism assemblies are connected. Level 4 complete!",
          true,
        );
        setGameStatus("Prism Bridge complete!");
        showLevelCompletion(
          "Level 4 · Prism Bridge",
          "Prism Bridge Complete!",
          "All six measured connections now form three stable prism assemblies.",
          "Continue to unlock the Final Lighthouse Challenge.",
          "Continue",
        );
        return;
      }

      renderPolarityObjective();
      setTrainingFeedback(
        `${completedAssembly} is stable. Begin ${getCurrentPolarityObjective().title}.`,
        true,
      );
      setGameStatus("Assembly complete. Next prism bridge ready.");
      return;
    }

    renderPolarityObjective();
    setTrainingFeedback(
      `Connection ${connectionNumber} is stable. Measure the remaining prisms in ${objective.title}.`,
      true,
    );
    setGameStatus("Prism connection complete. Continue the assembly.");
  }

  function finishLevelFiveConnection() {
    const objective = getCurrentPolarityObjective();
    if (
      !objective ||
      selectedPolarityBlockIds.length !== 2 ||
      levelFiveCompleted
    ) {
      return;
    }

    const blocks = selectedPolarityBlockIds.map((blockId) =>
      objective.blocks.find((block) => block.id === blockId),
    );
    const [firstBlock, secondBlock] = blocks;
    if (
      !firstBlock ||
      !secondBlock ||
      firstBlock.link !== 1 ||
      firstBlock.link !== secondBlock.link ||
      firstBlock.polarity === secondBlock.polarity ||
      firstBlock.partnerId !== secondBlock.id ||
      secondBlock.partnerId !== firstBlock.id ||
      selectedPolarityBlockIds.some(
        (blockId) =>
          !measuredPolarityBlockIds.has(blockId) ||
          connectedLevelFiveBlockIds.has(blockId),
      )
    ) {
      return;
    }

    const connectionKey =
      `${level5AssemblyIndex}:${[...selectedPolarityBlockIds].sort().join(":")}`;
    if (completedLevelFiveConnections.has(connectionKey)) {
      return;
    }

    completedLevelFiveConnections.add(connectionKey);
    for (const blockId of selectedPolarityBlockIds) {
      connectedLevelFiveBlockIds.add(blockId);
    }
    polarityBridgeAnimating = false;
    bridgeVisual.classList.remove("is-locking");
    bridgeVisual.classList.add("is-stable");
    bridgeVisual.setAttribute(
      "aria-label",
      `${bridgeLeft.textContent} and ${bridgeRight.textContent} form a stable final bridge`,
    );
    score += 100;
    renderScore();
    updateLevelProgress(
      (completedLevelFiveConnections.size / levelFiveAssemblies.length) * 100,
    );
    const record = document.createElement("span");
    record.className = "bridge-record";
    record.setAttribute("role", "listitem");
    record.dataset.assembly = String(level5AssemblyIndex + 1);
    record.textContent = `Final bridge ${level5AssemblyIndex + 1}: + ↔ −`;
    record.setAttribute(
      "aria-label",
      `${objective.title}: ${firstBlock.label} connected to ${secondBlock.label}`,
    );
    completedBridges.append(record);
    playSuccessSound();
    level5AssemblyIndex += 1;

    if (level5AssemblyIndex === levelFiveAssemblies.length) {
      levelFiveCompleted = true;
      selectedPolarityBlockIds = [];
      measuredPolarityBlockIds = new Set();
      activePolarityBlockId = null;
      updateLevelProgress(100);
      polarityDifficulty.textContent =
        "All six final bridges are stable. The lighthouse beacon is activating.";
      pairSelectionStatus.classList.remove("is-pair-rejected");
      pairSelectionStatus.classList.add("is-pair-ready");
      pairSelectionStatus.textContent =
        "All six measured opposite-polarity connections are stable.";
      renderAssemblyStatus();
      renderPolarityTray();
      renderTrainingReadouts();
      setTrainingFeedback(
        "All six bridges are stable. The final lighthouse beacon is activating!",
        true,
      );
      setGameStatus("Final Lighthouse Challenge complete!");
      showLevelCompletion(
        "Level 5 · Final Lighthouse Challenge",
        "The Lighthouse Is Awake!",
        "Every measured bridge is stable. Your final calibration has relit the coast.",
        "You completed all six final connections. Restart to sail the challenge again.",
        "Restart Game",
      );
      return;
    }

    renderAssemblyStatus();
    renderPolarityObjective();
    setTrainingFeedback(
      `${objective.title} is stable. Continue to ${getCurrentPolarityObjective().title}.`,
      true,
    );
    setGameStatus("Final bridge secured. Next lighthouse assembly ready.");
  }

  function showLevelCompletion(eyebrow, title, copy, nextMessage, buttonLabel) {
    if (gameState === GAME_STATE.LEVEL_COMPLETE) {
      return;
    }

    gameState = GAME_STATE.LEVEL_COMPLETE;
    stopCountdown();
    clearMovementInputs();
    polarityBridgeAnimating = false;
    playLevelCompletionSound();
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    pauseButton.hidden = true;
    touchControls.hidden = true;
    setCaliperControlsEnabled(false);
    completionEyebrow.textContent = eyebrow;
    completionTitle.textContent = title;
    completionCopy.textContent = copy;
    completionScreen.classList.toggle("is-prism-bridge", currentLevel === 4);
    completionScreen.classList.toggle(
      "is-final-victory",
      currentLevel === 5 && levelFiveCompleted,
    );
    beaconActivation.hidden = !(currentLevel === 5 && levelFiveCompleted);
    beaconActivation.classList.remove("is-activating");
    if (!beaconActivation.hidden) {
      void beaconActivation.offsetWidth;
      beaconActivation.classList.add("is-activating");
    }
    finalScoreDisplay.textContent = String(score);
    completionProgress.textContent = `${levelProgressPercent}%`;
    completionProgressTrack.setAttribute("aria-valuenow", String(levelProgressPercent));
    completionProgressTrack.setAttribute(
      "aria-valuetext",
      `${levelProgressPercent}% complete`,
    );
    completionProgressBar.style.width = `${levelProgressPercent}%`;
    continueMessage.textContent = nextMessage;
    continueButton.disabled = false;
    continueButton.textContent = buttonLabel;
    levelIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    completionScreen.hidden = false;
    continueButton.focus();
  }

  function endGameForNoLives() {
    gameState = GAME_STATE.GAME_OVER;
    stopCountdown();
    clearMovementInputs();
    pauseAudio();
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    pauseButton.hidden = true;
    touchControls.hidden = true;
    setCaliperControlsEnabled(false);
    setTrainingFeedback(
      currentLevel === 3
        ? "No lives remain. The Sea Fog Mission is over."
        : currentLevel === 4
          ? "No lives remain. The Prism Bridge mission is over."
          : currentLevel === 5
            ? "No lives remain. The Final Lighthouse Challenge is over."
            : "No lives remain. Training is over.",
      false,
    );
    setGameStatus(
      currentLevel === 3
        ? "Sea Fog Mission over - no lives remain."
        : currentLevel === 4
          ? "Prism Bridge over - no lives remain."
          : currentLevel === 5
            ? "Final Lighthouse Challenge over - no lives remain."
            : "Training over - no lives remain.",
    );
  }

  function submitPolarityMeasurement() {
    const block = getActivePolarityBlock();
    if (
      !block ||
      measuredPolarityBlockIds.has(block.id) ||
      isAdvancedPolarityBlockConnected(block.id)
    ) {
      return;
    }

    const difference = Math.abs(jawOpeningMm - block.widthMm);
    const tolerance = getMeasurementTolerance(block);
    const isAccurate = difference <= tolerance;
    showMeasurementResult(block, jawOpeningMm, isAccurate, tolerance);

    if (!isAccurate) {
      playErrorSound();
      updateLives(playerLives - 1);
      if (playerLives === 0) {
        endGameForNoLives();
        return;
      }

      setTrainingFeedback(
        `Not within ±${formatToleranceMm(tolerance)}. ` +
          `${difference.toFixed(1)} mm off; one life lost. Adjust and try again.`,
        false,
      );
      setGameStatus("Block measurement needs adjustment");
      return;
    }

    playSuccessSound();
    measuredPolarityBlockIds.add(block.id);
    const nextBlockId = selectedPolarityBlockIds.find(
      (selectedId) =>
        selectedId !== block.id && !measuredPolarityBlockIds.has(selectedId),
    );
    setActivePolarityBlock(nextBlockId || null);
    renderTrainingReadouts();
    renderPolarityTray();
    renderPolaritySelectionStatus();
    setCaliperControlsEnabled(true);
    setTrainingFeedback(
      nextBlockId
        ? `${block.label} measured. Measure the second selected block.`
        : `${block.label} measured. Select and measure a second block, then pair them.`,
      true,
    );
    setGameStatus("Block measurement accepted");
  }

  function rejectPolarityPair(rejectionType, message, statusMessage) {
    const rejectionKey =
      `${rejectionType}:${[...selectedPolarityBlockIds].sort().join(":")}`;
    if (rejectedPolarityPairKey === rejectionKey) {
      return;
    }

    rejectedPolarityPairKey = rejectionKey;
    playErrorSound();
    polarityPanel.classList.remove("is-rejecting");
    void polarityPanel.offsetWidth;
    polarityPanel.classList.add("is-rejecting");
    for (const blockId of selectedPolarityBlockIds) {
      const rejectedButton = polarityTray.querySelector(
        `[data-block-id="${blockId}"]`,
      );
      if (rejectedButton) {
        rejectedButton.classList.add("is-rejected");
      }
    }
    pairSelectionStatus.textContent = message;
    pairSelectionStatus.classList.remove("is-pair-ready");
    pairSelectionStatus.classList.add("is-pair-rejected");
    setTrainingFeedback(message, false);
    setGameStatus(statusMessage);
  }

  function pairSelectedPolarityBlocks() {
    if (
      gameState !== GAME_STATE.PLAYING ||
      !isPolarityLevel() ||
      polarityBridgeAnimating ||
      !areSelectedPolarityBlocksMeasured()
    ) {
      return;
    }

    const blocks = selectedPolarityBlockIds.map((blockId) =>
      getPolarityBlock(blockId),
    );
    if (blocks.some((block) => !block)) {
      return;
    }

    const [firstBlock, secondBlock] = blocks;
    if (firstBlock.polarity === secondBlock.polarity) {
      rejectPolarityPair(
        "polarity",
        "Same-polarity blocks repel. Replace one block with the opposite sign.",
        "Opposite polarities are required",
      );
      return;
    }

    if (
      currentLevel === 4 &&
      firstBlock.link !== secondBlock.link
    ) {
      const expectedFirstPartner = getCompatiblePolarityBlock(firstBlock);
      const expectedSecondPartner = getCompatiblePolarityBlock(secondBlock);
      const message =
        `${firstBlock.label} pairs with ${expectedFirstPartner ? expectedFirstPartner.label : "no block in this link"}; ` +
        `${secondBlock.label} pairs with ${expectedSecondPartner ? expectedSecondPartner.label : "no block in this link"}.`;
      rejectPolarityPair(
        "link",
        message,
        "Measured blocks are not the required bridge partners",
      );
      return;
    }

    if (
      currentLevel === 5 &&
      (firstBlock.link !== 1 ||
        secondBlock.link !== 1 ||
        firstBlock.partnerId !== secondBlock.id ||
        secondBlock.partnerId !== firstBlock.id)
    ) {
      rejectPolarityPair(
        "link",
        "These prisms are incompatible. Connect only the two named Link 1 partners.",
        "Only the marked opposite-polarity partners can form this final bridge",
      );
      return;
    }

    rejectedPolarityPairKey = null;
    polarityPanel.classList.remove("is-rejecting");
    for (const button of polarityTray.querySelectorAll(
      ".polarity-block-button",
    )) {
      button.classList.remove("is-rejected");
    }
    polarityBridgeAnimating = true;
    bridgeLeft.dataset.polarity = firstBlock.polarity;
    bridgeRight.dataset.polarity = secondBlock.polarity;
    bridgeLeft.textContent =
      `${firstBlock.polarity === "positive" ? "+" : "−"} ${firstBlock.label}`;
    bridgeRight.textContent =
      `${secondBlock.polarity === "positive" ? "+" : "−"} ${secondBlock.label}`;
    bridgeVisual.setAttribute(
      "aria-label",
      `${firstBlock.polarity} and ${secondBlock.polarity} blocks joining`,
    );
    bridgeVisual.hidden = false;
    bridgeVisual.classList.remove("is-stable");
    bridgeVisual.classList.remove("is-locking");
    void bridgeVisual.offsetWidth;
    bridgeVisual.classList.add("is-locking");
    pairSelectionStatus.classList.remove("is-pair-rejected");
    pairSelectionStatus.classList.add("is-pair-ready");
    pairSelectionStatus.textContent =
      "Opposite polarities matched. Locking the bridge.";
    updatePolarityControls();
    setTrainingFeedback("Opposite polarities detected. Locking the bridge…", true);
    setGameStatus("Bridge locking into place");
  }

  function finishPolarityBridge(event) {
    if (
      event.target !== bridgeJoint ||
      event.animationName !== "bridge-lock-flash" ||
      !polarityBridgeAnimating ||
      gameState !== GAME_STATE.PLAYING ||
      !isPolarityLevel()
    ) {
      return;
    }

    if (currentLevel === 4) {
      finishLevelFourConnection();
      return;
    }

    if (currentLevel === 5) {
      finishLevelFiveConnection();
      return;
    }

    if (completedPolarityObjectives.has(level2ObjectiveIndex)) {
      return;
    }
    completedPolarityObjectives.add(level2ObjectiveIndex);
    polarityBridgeAnimating = false;
    bridgeVisual.classList.remove("is-locking");
    bridgeVisual.classList.add("is-stable");
    const objectiveNumber = level2ObjectiveIndex + 1;
    const record = document.createElement("span");
    record.className = "bridge-record";
    record.setAttribute("role", "listitem");
    record.textContent = `Bridge ${objectiveNumber}: + ↔ −`;
    completedBridges.append(record);
    score += 100;
    renderScore();
    level2ObjectiveIndex += 1;
    updateLevelProgress(
      (level2ObjectiveIndex / polarityObjectives.length) * 100,
    );

    if (level2ObjectiveIndex === polarityObjectives.length) {
      renderTrainingReadouts();
      setTrainingFeedback("All three polarity bridges are stable. Level 2 complete!", true);
      setGameStatus("Polarity Challenge complete!");
      showLevelCompletion(
        "Level 2 · Polarity Challenge",
        "Polarity Challenge Complete!",
        "All three opposite-polarity bridges are stable. The coast is secure.",
        "Continue to Level 3: Sea Fog Mission.",
        "Continue to Level 3",
      );
      return;
    }

    const nextObjective = getCurrentPolarityObjective();
    renderPolarityObjective();
    setTrainingFeedback(
      `Bridge ${objectiveNumber} is stable. Next: ${nextObjective.title}.`,
      true,
    );
    setGameStatus("Bridge complete. Continue the polarity challenge.");
  }

  function submitMeasurement() {
    if (gameState !== GAME_STATE.PLAYING) {
      return;
    }

    const now = performance.now();
    if (now - lastSubmissionTime < SUBMISSION_REPEAT_WINDOW_MS) {
      return;
    }

    const activeBlock = isPolarityLevel() ? getActivePolarityBlock() : null;
    if (isPolarityLevel()) {
      if (!activeBlock || measuredPolarityBlockIds.has(activeBlock.id)) {
        return;
      }
    } else if (partTransitioning) {
      return;
    }

    const part = isPolarityLevel() ? null : getCurrentTrainingPart();
    if (
      (!isPolarityLevel() &&
        (!part ||
          (currentLevel === 3 &&
            completedLevel3Objectives.has(currentPartIndex)))) ||
      !Number.isFinite(jawOpeningMm)
    ) {
      return;
    }

    const attemptPartIndex =
      isPolarityLevel()
        ? getCurrentPolarityObjectiveIndex()
        : currentPartIndex;
    const attemptBlockId = activeBlock ? activeBlock.id : null;
    if (
      lastSubmission &&
      lastSubmission.level === currentLevel &&
      lastSubmission.partIndex === attemptPartIndex &&
      lastSubmission.blockId === attemptBlockId &&
      lastSubmission.widthMm === jawOpeningMm
    ) {
      return;
    }

    lastSubmissionTime = now;
    lastSubmission = {
      level: currentLevel,
      partIndex: attemptPartIndex,
      blockId: attemptBlockId,
      widthMm: jawOpeningMm,
    };

    if (isPolarityLevel()) {
      submitPolarityMeasurement();
      return;
    }

    const difference = Math.abs(jawOpeningMm - part.widthMm);
    const tolerance = getMeasurementTolerance(part);
    const isAccurate = difference <= tolerance;
    showMeasurementResult(part, jawOpeningMm, isAccurate, tolerance);

    if (isAccurate) {
      playSuccessSound();
      if (currentLevel === 3) {
        completedLevel3Objectives.add(currentPartIndex);
      }
      score += 100;
      renderScore();
      currentPartIndex += 1;
      const objectives =
        currentLevel === 3 ? level3Objectives : trainingParts;
      updateLevelProgress((currentPartIndex / objectives.length) * 100);

      if (currentPartIndex === objectives.length) {
        renderTrainingReadouts();
        if (currentLevel === 3) {
          setTrainingFeedback(
            "All three sea-fog objectives are complete. Level 3 complete!",
            true,
          );
          setGameStatus("Sea Fog Mission complete!");
          showLevelCompletion(
            "Level 3 · Sea Fog Mission",
            "Sea Fog Mission Complete!",
            "Every prism was measured within its exact tolerance through the moving fog.",
            "Continue to Level 4: Prism Bridge.",
            "Continue to Level 4",
          );
        } else {
          setTrainingFeedback(
            "All three parts measured correctly. Level 1 complete!",
            true,
          );
          setGameStatus("Level 1 Complete!");
          showLevelCompletion(
            "Level 1 · Beacon-Prism Caliper",
            "Training Complete!",
            "Every prism measured true. The lighthouse keeper is proud of you.",
            "Continue to Level 2: Polarity Challenge.",
            "Continue to Level 2",
          );
        }
        return;
      }

      jawOpeningMm = getCurrentTrainingPart().widthMm + 1.5;
      partArrivalProgress = 0;
      partTransitioning = true;
      submitMeasurementButton.disabled = true;
      playPartArrivalSound(0.4);
      renderTrainingReadouts();
      setTrainingFeedback(
        currentLevel === 3
          ? `Correct! +100 points. Now measure objective ${currentPartIndex + 1}.`
          : `Correct! +100 points. Now measure part ${currentPartIndex + 1}.`,
        true,
      );
      setGameStatus("Mission in Progress");
      return;
    }

    playErrorSound();
    updateLives(playerLives - 1);
    if (playerLives === 0) {
      endGameForNoLives();
      return;
    }

    const differenceText = difference.toFixed(1);
    setTrainingFeedback(
      `Not within ±${formatToleranceMm(tolerance)}. ${differenceText} mm off; ` +
        "one life lost. Adjust and try again.",
      false,
    );
    setGameStatus("Measurement needs adjustment");
  }

  function setGameStatus(message) {
    gameStatus.textContent = message;
  }

  function stopCountdown() {
    if (countdownTimer !== null) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
    }
  }

  function startCountdown() {
    if (gameState !== GAME_STATE.PLAYING || countdownTimer !== null) {
      return;
    }

    countdownTimer = window.setInterval(() => {
      if (gameState !== GAME_STATE.PLAYING) {
        return;
      }

      remainingSeconds = Math.max(0, remainingSeconds - 1);
      renderTimer();

      if (remainingSeconds === 0) {
        stopCountdown();
        gameState = GAME_STATE.GAME_OVER;
        clearMovementInputs();
        pauseAudio();
        trainingPanel.classList.remove("is-paused");
        hud.classList.remove("is-paused");
        pauseButton.hidden = true;
        touchControls.hidden = true;
        setCaliperControlsEnabled(false);
        trainingFeedback.textContent =
          currentLevel === 3
            ? "Time ran out before the Sea Fog Mission was complete."
            : currentLevel === 4
              ? "Time ran out before the Prism Bridge was complete."
              : currentLevel === 5
                ? "Time ran out before the Final Lighthouse Challenge was complete."
              : "Time ran out before training was complete.";
        setGameStatus(
          currentLevel === 3
            ? "Sea Fog Mission time is up!"
            : currentLevel === 4
              ? "Prism Bridge time is up!"
              : currentLevel === 5
                ? "Final Lighthouse Challenge time is up!"
                : "Time is up!",
        );
      }
    }, 1000);
  }

  function isMobileDirectionActive(direction) {
    for (const activeDirection of mobileInputs.values()) {
      if (activeDirection === direction) {
        return true;
      }
    }

    return false;
  }

  function updatePlayer(deltaTime) {
    if (gameState !== GAME_STATE.PLAYING) {
      player.walking = false;
      return;
    }

    partArrivalProgress = Math.min(1, partArrivalProgress + deltaTime * 1.8);
    if (partTransitioning && partArrivalProgress === 1) {
      partTransitioning = false;
      submitMeasurementButton.disabled = false;
    }
    renderedJawOpeningMm +=
      (jawOpeningMm - renderedJawOpeningMm) *
      (1 - Math.exp(-14 * deltaTime));
    if (Math.abs(jawOpeningMm - renderedJawOpeningMm) < 0.01) {
      renderedJawOpeningMm = jawOpeningMm;
    }
    const leftPressed =
      pressedKeys.has("arrowleft") ||
      pressedKeys.has("a") ||
      isMobileDirectionActive("left");
    const rightPressed =
      pressedKeys.has("arrowright") ||
      pressedKeys.has("d") ||
      isMobileDirectionActive("right");
    const direction = Number(rightPressed) - Number(leftPressed);

    if (direction === 0) {
      player.walking = false;
      player.idleTime += deltaTime;
    } else {
      player.facing = direction;
      player.walking = true;
      player.walkCycle += deltaTime * 10;
      player.x = Math.max(
        28,
        Math.min(CANVAS_WIDTH - 28, player.x + direction * 210 * deltaTime),
      );
    }

    checkCollectibleCollision();
  }

  function rectanglesOverlap(first, second) {
    return (
      first.x < second.x + second.width &&
      first.x + first.width > second.x &&
      first.y < second.y + second.height &&
      first.y + first.height > second.y
    );
  }

  function checkCollectibleCollision() {
    if (gameState !== GAME_STATE.PLAYING || collectible.collected) {
      return;
    }

    const playerBounds = {
      x: player.x - 22,
      y: player.groundY - 97,
      width: 44,
      height: 97,
    };

    if (rectanglesOverlap(playerBounds, collectible)) {
      collectible.collected = true;
      score += 100;
      renderScore();
      setGameStatus("Compass token secured! +100 points");
    }
  }

  function clearMovementInputs() {
    pressedKeys.clear();
    mobileInputs.clear();
    player.walking = false;
  }

  function handleMovementKeyDown(event) {
    const key = event.key.toLowerCase();
    if (gameState !== GAME_STATE.PLAYING) {
      return;
    }

    if (MOVEMENT_KEYS.has(key)) {
      event.preventDefault();
      pressedKeys.add(key);
      return;
    }

    if (JAW_CLOSE_KEYS.has(key)) {
      event.preventDefault();
      adjustJaws(-1);
      return;
    }

    if (JAW_OPEN_KEYS.has(key)) {
      event.preventDefault();
      adjustJaws(1);
      return;
    }

    if (
      SUBMIT_KEYS.has(key) &&
      !event.repeat &&
      !(event.target instanceof HTMLButtonElement)
    ) {
      event.preventDefault();
      submitMeasurement();
      return;
    }

    if (
      key === "enter" &&
      !event.repeat &&
      event.target instanceof HTMLButtonElement &&
      event.target.classList.contains("polarity-block-button")
    ) {
      event.preventDefault();
      submitMeasurement();
    }
  }

  function handleMovementKeyUp(event) {
    const key = event.key.toLowerCase();
    if (MOVEMENT_KEYS.has(key)) {
      pressedKeys.delete(key);
    }

    if (
      gameState === GAME_STATE.PLAYING &&
      (MOVEMENT_KEYS.has(key) ||
        JAW_CLOSE_KEYS.has(key) ||
        JAW_OPEN_KEYS.has(key))
    ) {
      event.preventDefault();
    }
  }

  function bindMovementButton(button) {
    const direction = button.dataset.direction;

    button.addEventListener("pointerdown", (event) => {
      if (gameState !== GAME_STATE.PLAYING) {
        return;
      }

      event.preventDefault();
      if (event.isTrusted) {
        button.setPointerCapture(event.pointerId);
      }
      mobileInputs.set(`pointer:${event.pointerId}`, direction);
    });

    const releasePointer = (event) => {
      mobileInputs.delete(`pointer:${event.pointerId}`);
    };
    button.addEventListener("pointerup", releasePointer);
    button.addEventListener("pointercancel", releasePointer);
    button.addEventListener("lostpointercapture", releasePointer);

    button.addEventListener(
      "touchstart",
      (event) => {
        if (gameState !== GAME_STATE.PLAYING) {
          return;
        }

        event.preventDefault();
        for (const touch of event.changedTouches) {
          mobileInputs.set(`touch:${touch.identifier}`, direction);
        }
      },
      { passive: false },
    );

    const releaseTouches = (event) => {
      for (const touch of event.changedTouches) {
        mobileInputs.delete(`touch:${touch.identifier}`);
      }
    };
    button.addEventListener("touchend", releaseTouches, { passive: false });
    button.addEventListener("touchcancel", releaseTouches, { passive: false });
  }

  function drawScene(time) {
    context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawSky();
    drawStars(time);
    drawMoon();
    drawClouds(time);
    drawDistantCoast();
    drawOcean(time);
    const fogIntensity =
      currentLevel === 2 || currentLevel === 3 || currentLevel === 4 || currentLevel === 5
        ? getSeaFogIntensity(time)
        : 0;
    const beamAngle = drawBeaconBeam(time);
    drawLightReflection(time, beamAngle, fogIntensity);
    drawRockyCoast();
    drawLighthouse();
    if (currentLevel === 5) {
      drawLevelFiveBeaconAura(time);
    }
    if (currentLevel === 3 || currentLevel === 4 || currentLevel === 5) {
      drawSeaFog(time);
      drawFogParticles(time, fogIntensity);
      drawFogBeaconScatter(fogIntensity, beamAngle);
      if (currentLevel === 4 || currentLevel === 5) {
        drawBridgeFogDepth(time, fogIntensity);
      }
    }
    if (!collectible.collected) {
      drawCollectible();
    }
    if (!trainingPanel.hidden) {
      drawCaliper();
    }
    if (currentLevel === 2 || currentLevel === 3 || currentLevel === 4 || currentLevel === 5) {
      updateFogIndicator(fogIntensity);
      if (currentLevel === 2) {
        drawSeaFog(time);
      }
      if (fogIntensity > 0.01) {
        drawPrismRefraction(time, fogIntensity);
      }
    }
    drawExplorer();

    if (gameState === GAME_STATE.PLAYING) {
      drawCanvasMessage("Game Started!", 112, 25);
    } else if (gameState === GAME_STATE.PAUSED) {
      drawCanvasMessage("Paused");
    } else if (gameState === GAME_STATE.LEVEL_COMPLETE) {
      drawCanvasMessage(
        currentLevel === 5 && levelFiveCompleted
          ? "Beacon Activated!"
          : "Level Complete!",
      );
    } else if (gameState === GAME_STATE.GAME_OVER) {
      drawCanvasMessage(
        playerLives === 0
          ? currentLevel === 3
            ? "Mission Failed"
            : currentLevel === 4
              ? "Bridge Failed"
              : currentLevel === 5
                ? "Beacon Unlit"
                : "Training Over"
          : currentLevel === 3
            ? "Mission time expired"
            : currentLevel === 4
              ? "Bridge time expired"
              : currentLevel === 5
                ? "Final challenge time expired"
                : "Time is up!",
      );
    }
  }

  function drawCollectible() {
    const centerX = collectible.x + collectible.width / 2;
    const centerY = collectible.y + collectible.height / 2;

    context.fillStyle = collectibleGlow;
    context.fillRect(centerX - 26, centerY - 26, 52, 52);
    context.beginPath();
    context.arc(centerX, centerY, 9, 0, Math.PI * 2);
    context.fillStyle = "#efc766";
    context.fill();
    context.strokeStyle = "#fff0b9";
    context.lineWidth = 1.5;
    context.stroke();

    context.beginPath();
    context.moveTo(centerX, centerY - 6);
    context.lineTo(centerX + 2, centerY - 1);
    context.lineTo(centerX + 6, centerY);
    context.lineTo(centerX + 1, centerY + 2);
    context.lineTo(centerX, centerY + 6);
    context.lineTo(centerX - 2, centerY + 1);
    context.lineTo(centerX - 6, centerY);
    context.lineTo(centerX - 1, centerY - 2);
    context.closePath();
    context.fillStyle = "#28536a";
    context.fill();
  }

  function drawCaliper() {
    const panelX = 170;
    const panelY = 142;
    const panelWidth = 620;
    const panelHeight = 210;
    const fontScale = CANVAS_WIDTH / Math.max(canvas.clientWidth, 1);
    const fontSize = (size) => size * fontScale;
    const compactLayout = canvas.clientWidth < 520;
    const part =
      isPolarityLevel()
        ? getActivePolarityBlock()
        : getCurrentTrainingPart();
    const objective =
      isPolarityLevel() ? getCurrentPolarityObjective() : null;
    const caliperTitle =
      currentLevel === 1
        ? compactLayout
          ? "PRISM CALIPER"
          : "LEVEL 1  /  BEACON-PRISM CALIPER"
        : currentLevel === 2
          ? compactLayout
            ? "POLARITY CALIPER"
            : "LEVEL 2  /  POLARITY CHALLENGE"
          : currentLevel === 3
            ? compactLayout
              ? "SEA FOG CALIPER"
              : "LEVEL 3  /  SEA FOG MISSION"
            : currentLevel === 4
              ? compactLayout
                ? "PRISM BRIDGE CALIPER"
                : "LEVEL 4  /  PRISM BRIDGE"
              : compactLayout
                ? "FINAL BEACON CALIPER"
                : "LEVEL 5  /  FINAL LIGHTHOUSE CHALLENGE";
    const objectiveLabel =
      currentLevel === 1
        ? part
          ? compactLayout
            ? `PART ${currentPartIndex + 1}/${trainingParts.length}`
            : `PART ${currentPartIndex + 1} OF ${trainingParts.length}`
          : "TRAINING COMPLETE"
        : currentLevel === 2
          ? objective
            ? compactLayout
              ? `PAIR ${getCurrentPolarityObjectiveIndex() + 1}/${getPolarityObjectives().length}`
              : `OBJECTIVE ${getCurrentPolarityObjectiveIndex() + 1} OF ${getPolarityObjectives().length}`
            : "BRIDGES COMPLETE"
          : currentLevel === 3
            ? part
              ? compactLayout
                ? `OBJECTIVE ${currentPartIndex + 1}/${level3Objectives.length}`
                : `OBJECTIVE ${currentPartIndex + 1} OF ${level3Objectives.length}`
              : "MISSION COMPLETE"
            : currentLevel === 4
              ? objective
                ? compactLayout
                  ? `ASSEMBLY ${getCurrentPolarityObjectiveIndex() + 1}/${levelFourAssemblies.length}`
                  : `ASSEMBLY ${getCurrentPolarityObjectiveIndex() + 1} OF ${levelFourAssemblies.length}`
                : "BRIDGES COMPLETE"
              : objective
                ? compactLayout
                  ? `FINAL BRIDGE ${getCurrentPolarityObjectiveIndex() + 1}/${levelFiveAssemblies.length}`
                  : `FINAL BRIDGE ${getCurrentPolarityObjectiveIndex() + 1} OF ${levelFiveAssemblies.length}`
                : "FINAL BRIDGES COMPLETE";
    const partColor =
      part && isPolarityLevel()
        ? currentLevel === 5
          ? LEVEL_FIVE_ASSEMBLY_TINTS[level5AssemblyIndex][part.polarity]
          : currentLevel === 4
            ? LEVEL_FOUR_ASSEMBLY_TINTS[level4AssemblyIndex][part.polarity]
            : part.polarity === "positive"
              ? "#398f88"
              : "#ae684c"
        : part
          ? part.color
          : null;
    const openingPixels = renderedJawOpeningMm * CALIPER_PIXELS_PER_MM;
    const leftJawX = CALIPER_CENTER_X - openingPixels / 2;
    const rightJawX = CALIPER_CENTER_X + openingPixels / 2;
    const aligned =
      part !== null &&
      Math.abs(jawOpeningMm - part.widthMm) <=
        getMeasurementTolerance(part);

    context.save();
    context.beginPath();
    context.moveTo(panelX + 12, panelY);
    context.lineTo(panelX + panelWidth - 12, panelY);
    context.quadraticCurveTo(panelX + panelWidth, panelY, panelX + panelWidth, panelY + 12);
    context.lineTo(panelX + panelWidth, panelY + panelHeight - 12);
    context.quadraticCurveTo(
      panelX + panelWidth,
      panelY + panelHeight,
      panelX + panelWidth - 12,
      panelY + panelHeight,
    );
    context.lineTo(panelX + 12, panelY + panelHeight);
    context.quadraticCurveTo(panelX, panelY + panelHeight, panelX, panelY + panelHeight - 12);
    context.lineTo(panelX, panelY + 12);
    context.quadraticCurveTo(panelX, panelY, panelX + 12, panelY);
    context.closePath();
    context.fillStyle = "rgb(4 20 34 / 88%)";
    context.fill();
    context.strokeStyle = "rgb(237 199 119 / 78%)";
    context.lineWidth = 1.5;
    context.stroke();

    context.textAlign = "left";
    context.textBaseline = "middle";
    context.fillStyle = "#edc777";
    context.font = `700 ${fontSize(compactLayout ? 12 : 14)}px 'Segoe UI', Tahoma, sans-serif`;
    context.fillText(caliperTitle, panelX + 18, panelY + 22);
    context.textAlign = "right";
    context.fillStyle = "#c3d4d6";
    context.font = `${fontSize(compactLayout ? 10 : 12)}px 'Segoe UI', Tahoma, sans-serif`;
    context.fillText(objectiveLabel, panelX + panelWidth - 18, panelY + 22);

    if (!part) {
      context.textAlign = "center";
      context.fillStyle = "#f4e4bc";
      context.font = `600 ${fontSize(21)}px Georgia, 'Times New Roman', serif`;
      context.fillText(
        currentLevel === 1
          ? "All training parts measured"
          : isPolarityLevel()
            ? objective
              ? "PAIR READY"
              : "All polarity bridges are stable"
            : "All fog prisms measured",
        CALIPER_CENTER_X,
        panelY + 112,
      );
      context.restore();
      return;
    }

    context.fillStyle = "#b8cbd1";
    if (compactLayout) {
      context.textAlign = "center";
      context.font = `${fontSize(9.5)}px 'Segoe UI', Tahoma, sans-serif`;
      context.fillText(
        `TGT ${part.widthMm.toFixed(1)}${currentLevel === 3 || currentLevel === 4 || currentLevel === 5 ? ` ±${formatToleranceMm(part.toleranceMm).replace(" mm", "")}` : ""}  |  JAW ${jawOpeningMm.toFixed(1)} mm`,
        CALIPER_CENTER_X,
        panelY + 55,
      );
    } else {
      context.textAlign = "left";
      context.font = `${fontSize(12)}px 'Segoe UI', Tahoma, sans-serif`;
      context.fillText(
        `TARGET  ${part.widthMm.toFixed(1)} mm${currentLevel === 3 || currentLevel === 4 || currentLevel === 5 ? ` · ±${formatToleranceMm(part.toleranceMm)}` : ""}`,
        panelX + 20,
        panelY + 48,
      );
      context.textAlign = "right";
      context.fillText(
        `JAW OPENING  ${jawOpeningMm.toFixed(1)} mm`,
        panelX + panelWidth - 20,
        panelY + 48,
      );
    }

    const scaleWidth = CALIPER_MAX_WIDTH_MM * CALIPER_PIXELS_PER_MM;
    context.fillStyle = caliperRailGradient;
    context.fillRect(CALIPER_SCALE_START_X, CALIPER_SCALE_Y - 4, scaleWidth, 11);
    context.strokeStyle = "#344b58";
    context.lineWidth = 1;
    context.strokeRect(CALIPER_SCALE_START_X, CALIPER_SCALE_Y - 4, scaleWidth, 11);

    for (let halfMillimeter = 0; halfMillimeter <= 60; halfMillimeter += 1) {
      const x = CALIPER_SCALE_START_X + halfMillimeter * (CALIPER_PIXELS_PER_MM / 2);
      const isFiveMillimeterMark = halfMillimeter % 10 === 0;
      const isWholeMillimeterMark = halfMillimeter % 2 === 0;
      const tickLength = isFiveMillimeterMark ? 15 : isWholeMillimeterMark ? 10 : 6;
      const advancedScale = currentLevel === 4 || currentLevel === 5;

      context.beginPath();
      context.moveTo(x, CALIPER_SCALE_Y - tickLength - 4);
      context.lineTo(x, CALIPER_SCALE_Y + 7);
      context.strokeStyle = isFiveMillimeterMark
        ? advancedScale
          ? "#e8c878"
          : "#9a7744"
        : advancedScale
          ? isWholeMillimeterMark
            ? "#9bb3b6"
            : "#627b85"
          : "#526870";
      context.lineWidth = isFiveMillimeterMark ? 1.9 : isWholeMillimeterMark ? 1.2 : 1;
      context.stroke();

      if (isFiveMillimeterMark) {
        context.textAlign = "center";
        context.textBaseline = "top";
        context.fillStyle = advancedScale ? "#ffe3a2" : "#f1d99e";
        context.font = `${fontSize(compactLayout ? 9 : 11)}px 'Segoe UI', Tahoma, sans-serif`;
        context.fillText(String(halfMillimeter / 2), x, CALIPER_SCALE_Y + 9);
      }
    }

    if (currentLevel === 3 || currentLevel === 4 || currentLevel === 5) {
      drawLevelThreeToleranceGuides(part);
    }

    const vernierWidth = rightJawX - leftJawX;
    context.fillStyle = vernierScaleGradient;
    context.fillRect(leftJawX, CALIPER_SCALE_Y + 22, vernierWidth, 8);
    context.strokeStyle = "#c6d4ce";
    context.lineWidth = 1;
    context.strokeRect(leftJawX, CALIPER_SCALE_Y + 22, vernierWidth, 8);
    for (let division = 0; division <= 10; division += 1) {
      const x = leftJawX + (vernierWidth * division) / 10;
      context.beginPath();
      context.moveTo(x, CALIPER_SCALE_Y + 23);
      context.lineTo(x, CALIPER_SCALE_Y + (division % 5 === 0 ? 30 : 27));
      context.strokeStyle = "#263d49";
      context.stroke();
    }

    const partWidthPixels = part.widthMm * CALIPER_PIXELS_PER_MM;
    const arrivalEase = 1 - Math.pow(1 - partArrivalProgress, 3);
    const arrivalOffset = -CANVAS_WIDTH * 0.11 * (1 - arrivalEase);
    const partLeft = CALIPER_CENTER_X - partWidthPixels / 2 + arrivalOffset;
    const partY = 266;
    const partHeight = 28;
    drawPrism(
      part,
      partLeft,
      partY,
      partWidthPixels,
      partHeight,
      fontSize,
      compactLayout,
      partColor,
    );
    drawMeasurementIndicator(leftJawX, rightJawX, aligned, fontSize, compactLayout);
    drawCaliperJaw(leftJawX, "left", aligned);
    drawCaliperJaw(rightJawX, "right", aligned);

    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#e5d7b1";
    context.font = `600 ${fontSize(compactLayout ? 8.5 : 11)}px 'Segoe UI', Tahoma, sans-serif`;
    context.fillText(part.label.toUpperCase(), CALIPER_CENTER_X, partY + partHeight + 13);

    if (!compactLayout) {
      context.textAlign = "left";
      context.textBaseline = "middle";
      context.fillStyle = "#9db7bd";
      context.font = `${fontSize(10)}px 'Segoe UI', Tahoma, sans-serif`;
      context.fillText("VERNIER SCALE  ·  mm", panelX + 18, panelY + panelHeight - 17);
    }
    context.restore();
  }

  function drawLevelThreeToleranceGuides(part) {
    const halfWidth = (part.widthMm * CALIPER_PIXELS_PER_MM) / 2;
    const toleranceHalfWidth =
      (part.toleranceMm * CALIPER_PIXELS_PER_MM) / 2;
    const markerY = CALIPER_SCALE_Y - 20;
    const guideOpacity = 0.62 + Math.sin(animationTime * 2) * 0.12;

    context.save();
    context.globalCompositeOperation = "screen";
    context.globalAlpha = guideOpacity;
    context.fillStyle = currentLevel === 4 || currentLevel === 5 ? "#ffd986" : "#91f0c8";
    context.strokeStyle = currentLevel === 4 || currentLevel === 5 ? "#fff0bd" : "#c3f6da";
    context.lineWidth = currentLevel === 4 || currentLevel === 5 ? 1.4 : 1;

    for (let side = -1; side <= 1; side += 2) {
      const targetX = CALIPER_CENTER_X + side * halfWidth;
      context.fillRect(
        targetX - toleranceHalfWidth,
        markerY,
        toleranceHalfWidth * 2,
        3,
      );
      context.beginPath();
      context.moveTo(targetX, markerY - 2);
      context.lineTo(targetX, CALIPER_SCALE_Y - 7);
      context.stroke();
    }
    context.restore();
  }

  function drawPrism(
    part,
    x,
    y,
    width,
    height,
    fontSize,
    compactLayout,
    partColor,
  ) {
    const bevel = context.createLinearGradient(0, y, 0, y + height);
    const isAdvancedPrism = currentLevel === 4 || currentLevel === 5;
    const highlightColor = currentLevel === 5
      ? part.polarity === "positive" ? "#d4fff7" : "#fff0c8"
      : part.polarity === "positive" ? "#dcfff4" : "#fff0d4";
    const shadeColor = currentLevel === 5
      ? part.polarity === "positive" ? "#164657" : "#583b38"
      : part.polarity === "positive" ? "#20525f" : "#5e3d35";
    bevel.addColorStop(0, isAdvancedPrism ? highlightColor : "#e7f3e5");
    bevel.addColorStop(0.18, partColor);
    bevel.addColorStop(0.4, isAdvancedPrism ? highlightColor : partColor);
    bevel.addColorStop(0.58, partColor);
    bevel.addColorStop(0.82, isAdvancedPrism ? shadeColor : partColor);
    bevel.addColorStop(1, "#233e4c");

    context.save();
    context.globalAlpha = isAdvancedPrism
      ? 0.76 + partArrivalProgress * 0.24
      : 0.55 + partArrivalProgress * 0.45;
    tracePrismShape(part.shape, x, y, width, height);
    context.shadowColor = partColor;
    context.shadowBlur = isAdvancedPrism
      ? partArrivalProgress < 1
        ? 16
        : 10
      : partArrivalProgress < 1
        ? 10
        : 5;
    context.fillStyle = bevel;
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = "#d8ece4";
    context.lineWidth = 1.5;
    context.stroke();

    if (isAdvancedPrism) {
      context.save();
      context.globalCompositeOperation = "screen";
      context.globalAlpha = 0.42;
      context.beginPath();
      context.moveTo(x + width * 0.49, y + 2);
      context.lineTo(x + width * 0.43, y + height - 2);
      context.strokeStyle = highlightColor;
      context.lineWidth = Math.max(1, width * 0.022);
      context.stroke();
      context.beginPath();
      context.moveTo(x + width * 0.68, y + 4);
      context.lineTo(x + width * 0.72, y + height * 0.46);
      context.strokeStyle = "rgb(255 255 255 / 82%)";
      context.lineWidth = Math.max(0.8, width * 0.012);
      context.stroke();
      context.restore();
    }

    if (currentLevel === 5) {
      context.save();
      tracePrismShape(part.shape, x, y, width, height);
      context.clip();
      const sheenOffset =
        positiveModulo(animationTime * 0.22 + part.widthMm * 0.035, 1.45) - 0.22;
      const sheenX = x + width * sheenOffset;
      const sheen = context.createLinearGradient(
        sheenX - width * 0.12,
        y,
        sheenX + width * 0.12,
        y + height,
      );
      sheen.addColorStop(0, "rgb(255 255 255 / 0%)");
      sheen.addColorStop(0.5, "rgb(255 255 255 / 38%)");
      sheen.addColorStop(1, "rgb(255 255 255 / 0%)");
      context.globalCompositeOperation = "screen";
      context.globalAlpha = 0.62;
      context.fillStyle = sheen;
      context.fillRect(x, y, width, height);
      context.restore();
    }

    context.beginPath();
    if (part.shape === "cylinder") {
      context.ellipse(x + 8, y + height / 2, 4, height / 2 - 2, 0, 0, Math.PI * 2);
      context.ellipse(
        x + width - 8,
        y + height / 2,
        4,
        height / 2 - 2,
        0,
        0,
        Math.PI * 2,
      );
    } else if (part.shape === "triangle") {
      context.moveTo(x + width * 0.5, y + 3);
      context.lineTo(x + width * 0.5, y + height - 2);
    } else {
      context.moveTo(x + width * 0.14, y + 2);
      context.lineTo(x + width * 0.14, y + height - 2);
      context.moveTo(x + width * 0.86, y + 2);
      context.lineTo(x + width * 0.86, y + height - 2);
    }
    context.strokeStyle = "rgb(240 248 233 / 55%)";
    context.lineWidth = 1.25;
    context.stroke();

    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#f8f3dd";
    context.shadowColor = "rgb(4 20 34 / 85%)";
    context.shadowBlur = 4;
    context.font = `700 ${fontSize(compactLayout ? 9 : 12)}px 'Segoe UI', Tahoma, sans-serif`;
    context.fillText(
      `${part.polarity ? (part.polarity === "positive" ? "+" : "−") + " " : ""}${part.widthMm.toFixed(1)} mm`,
      x + width / 2,
      y + height / 2,
    );
    context.restore();
  }

  function tracePrismShape(shape, x, y, width, height) {
    context.beginPath();
    if (shape === "cylinder") {
      const radius = height / 2;
      context.moveTo(x + radius, y);
      context.lineTo(x + width - radius, y);
      context.quadraticCurveTo(x + width, y, x + width, y + radius);
      context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      context.lineTo(x + radius, y + height);
      context.quadraticCurveTo(x, y + height, x, y + radius);
      context.quadraticCurveTo(x, y, x + radius, y);
    } else if (shape === "triangle") {
      context.moveTo(x + width * 0.5, y);
      context.lineTo(x + width, y + height);
      context.lineTo(x, y + height);
    } else {
      context.moveTo(x + width * 0.14, y);
      context.lineTo(x + width * 0.86, y);
      context.lineTo(x + width, y + height * 0.5);
      context.lineTo(x + width * 0.86, y + height);
      context.lineTo(x + width * 0.14, y + height);
      context.lineTo(x, y + height * 0.5);
    }
    context.closePath();
  }

  function drawMeasurementIndicator(leftX, rightX, aligned, fontSize, compactLayout) {
    const indicatorY = 253;
    const color = currentLevel === 4 || currentLevel === 5
      ? aligned
        ? currentLevel === 5 ? "#fff0a8" : "#ffe2a0"
        : "#8fe4d0"
      : aligned
        ? "#91f0c8"
        : "#7ccbd2";
    const label = aligned ? "ALIGNED" : `${jawOpeningMm.toFixed(1)} mm`;
    context.save();
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 1.75;
    context.shadowColor = color;
    context.shadowBlur = aligned ? 12 : 4;
    context.beginPath();
    context.moveTo(leftX, indicatorY + 7);
    context.lineTo(leftX, indicatorY);
    context.lineTo(rightX, indicatorY);
    context.lineTo(rightX, indicatorY + 7);
    context.stroke();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `700 ${fontSize(compactLayout ? 8.5 : 11)}px 'Segoe UI', Tahoma, sans-serif`;
    const badgeWidth = context.measureText(label).width + 10;
    const badgeHeight = compactLayout ? 13 : 16;
    const badgeX = (leftX + rightX - badgeWidth) / 2;
    const badgeY = indicatorY - badgeHeight - 5;
    context.fillStyle = "rgb(4 21 34 / 88%)";
    context.fillRect(badgeX, badgeY, badgeWidth, badgeHeight);
    context.strokeStyle = aligned
      ? "rgb(145 240 200 / 72%)"
      : "rgb(124 203 210 / 55%)";
    context.lineWidth = 1;
    context.strokeRect(badgeX, badgeY, badgeWidth, badgeHeight);
    context.fillStyle = color;
    context.fillText(label, (leftX + rightX) / 2, badgeY + badgeHeight / 2);
    context.restore();
  }

  function drawCaliperJaw(x, side, aligned) {
    const color = aligned ? "#f4d88f" : "#b9e0df";
    const tipDirection = side === "left" ? 1 : -1;
    const glowPulse =
      (currentLevel === 3 || currentLevel === 4 || currentLevel === 5) && aligned
        ? 0.82 + Math.sin(animationTime * 3) * 0.18
        : 1;
    const metalGradient = context.createLinearGradient(x - 7, 0, x + 7, 0);
    if (currentLevel === 4 || currentLevel === 5) {
      metalGradient.addColorStop(0, "#405a65");
      metalGradient.addColorStop(0.18, "#b4c8c7");
      metalGradient.addColorStop(0.42, "#fff4d6");
      metalGradient.addColorStop(0.56, "#f6f7e9");
      metalGradient.addColorStop(0.8, "#9db7b5");
      metalGradient.addColorStop(1, "#344d5a");
    } else {
      metalGradient.addColorStop(0, "#536872");
      metalGradient.addColorStop(0.22, "#dce7e2");
      metalGradient.addColorStop(0.5, "#f3f3e5");
      metalGradient.addColorStop(0.78, "#93a8a9");
      metalGradient.addColorStop(1, "#405963");
    }

    context.save();
    context.strokeStyle = aligned
      ? currentLevel === 4 || currentLevel === 5
        ? "#fff2c8"
        : "#fff0b7"
      : "#3b5967";
    context.fillStyle = metalGradient;
    context.lineWidth = 1.25;
    context.shadowColor = color;
    context.shadowBlur = aligned ? 16 * glowPulse : 5;

    context.beginPath();
    context.moveTo(x - 6, CALIPER_SCALE_Y - 8);
    context.lineTo(x + 6, CALIPER_SCALE_Y - 8);
    context.lineTo(x + 6, 290);
    context.lineTo(x + tipDirection * 17, 290);
    context.lineTo(x + tipDirection * 17, 297);
    context.lineTo(x - 6, 297);
    context.stroke();
    context.fill();

    context.beginPath();
    context.moveTo(x - 3, CALIPER_SCALE_Y - 6);
    context.lineTo(x - 3, 286);
    context.strokeStyle = "rgb(255 255 255 / 68%)";
    context.lineWidth = 0.75;
    context.stroke();

    if (currentLevel === 3 || currentLevel === 4 || currentLevel === 5) {
      context.beginPath();
      context.moveTo(x + 3, CALIPER_SCALE_Y - 6);
      context.lineTo(x + 3, 286);
      context.strokeStyle = aligned
        ? "rgb(255 237 184 / 82%)"
        : "rgb(177 225 223 / 48%)";
      context.lineWidth = 0.75;
      context.stroke();
    }

    if (currentLevel === 5) {
      context.beginPath();
      context.moveTo(x + tipDirection * 13, 290);
      context.lineTo(x + tipDirection * 13, 297);
      context.strokeStyle = aligned
        ? "rgb(255 231 163 / 92%)"
        : "rgb(176 234 231 / 64%)";
      context.lineWidth = 1.15;
      context.shadowColor = color;
      context.shadowBlur = aligned ? 8 * glowPulse : 2;
      context.stroke();
      context.shadowBlur = 0;
    }

    context.beginPath();
    context.arc(x, CALIPER_SCALE_Y - 2, 6, 0, Math.PI * 2);
    context.fillStyle = metalGradient;
    context.fill();

    context.shadowBlur = 0;
    context.beginPath();
    context.arc(x, CALIPER_SCALE_Y - 2, 2, 0, Math.PI * 2);
    context.fillStyle = aligned ? "#a77b35" : "#536872";
    context.fill();

    context.beginPath();
    context.arc(x, 278, 2.4, 0, Math.PI * 2);
    context.fillStyle = "#52666e";
    context.fill();
    context.beginPath();
    context.arc(x, 278, 3.2, 0, Math.PI * 2);
    context.strokeStyle = "rgb(255 255 255 / 62%)";
    context.lineWidth = 0.7;
    context.stroke();

    context.beginPath();
    context.moveTo(x + tipDirection * 2, CALIPER_SCALE_Y + 8);
    context.lineTo(x + tipDirection * 2, 283);
    context.strokeStyle = "rgb(255 255 255 / 62%)";
    context.lineWidth = 1;
    context.stroke();
    context.restore();
  }

  function drawSky() {
    context.fillStyle = skyGradient;
    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  function drawStars(time) {
    for (const star of stars) {
      const twinkle = 0.38 + (Math.sin(time * star.speed + star.phase) + 1) * 0.3;
      context.globalAlpha = twinkle;
      context.fillStyle = "#e5eff0";
      context.fillRect(star.x, star.y, star.radius, star.radius);

      if (star.radius > 1.45) {
        context.fillRect(star.x - 2, star.y + star.radius / 2, 4, 0.6);
        context.fillRect(star.x + star.radius / 2, star.y - 2, 0.6, 4);
      }
    }

    context.globalAlpha = 1;
  }

  function drawMoon() {
    context.fillStyle = moonGlow;
    context.fillRect(moon.x - 110, moon.y - 110, 220, 220);

    context.beginPath();
    context.arc(moon.x, moon.y, moon.radius, 0, Math.PI * 2);
    context.fillStyle = "#e4e9dc";
    context.fill();

    context.beginPath();
    context.arc(moon.x - 9, moon.y - 5, moon.radius - 2, 0, Math.PI * 2);
    context.fillStyle = "#c7d5dc";
    context.fill();

    context.beginPath();
    context.arc(moon.x - 14, moon.y - 5, moon.radius - 2, 0, Math.PI * 2);
    context.fillStyle = "#e4e9dc";
    context.fill();
  }

  function drawClouds(time) {
    for (const cloud of clouds) {
      const x = ((cloud.startX + time * cloud.speed + 150) % (CANVAS_WIDTH + 300)) - 150;
      const scale = cloud.scale;

      context.beginPath();
      context.ellipse(x, cloud.y, 43 * scale, 12 * scale, 0, 0, Math.PI * 2);
      context.ellipse(x - 20 * scale, cloud.y + 1 * scale, 22 * scale, 10 * scale, 0, 0, Math.PI * 2);
      context.ellipse(x + 17 * scale, cloud.y - 4 * scale, 25 * scale, 14 * scale, 0, 0, Math.PI * 2);
      context.ellipse(x + 39 * scale, cloud.y + 2 * scale, 19 * scale, 9 * scale, 0, 0, Math.PI * 2);
      context.fillStyle = `rgba(116, 151, 177, ${cloud.opacity})`;
      context.fill();
    }
  }

  function positiveModulo(value, divisor) {
    return ((value % divisor) + divisor) % divisor;
  }

  function getFogLayerLeft(layer, elapsed) {
    const cycleWidth = CANVAS_WIDTH + layer.width;
    return positiveModulo(elapsed * layer.speed + layer.phase, cycleWidth) -
      layer.width;
  }

  function getFogLayerCenterY(layer, localX, elapsed) {
    const wave = localX * layer.frequency + elapsed * 0.62 + layer.wavePhase;
    return (
      layer.y +
      Math.sin(wave) * layer.amplitude +
      Math.sin(wave * 0.53 - elapsed * 0.4) * layer.amplitude * 0.32
    );
  }

  function getActiveFogLayers() {
    return currentLevel === 3 || currentLevel === 4 || currentLevel === 5
      ? level3SeaFogLayers
      : seaFogLayers;
  }

  function getLevelFourFogScale(elapsed) {
    const assemblyScale = 0.88 + level4AssemblyIndex * 0.08;
    const weatherDrift = 0.96 + Math.sin(elapsed * 0.16) * 0.04;
    return assemblyScale * weatherDrift;
  }

  function getLevelFiveFogScale(elapsed) {
    const assemblyScale = 0.92 + level5AssemblyIndex * 0.055;
    const weatherDrift = 0.9 + Math.sin(elapsed * 0.19) * 0.1;
    return assemblyScale * weatherDrift;
  }

  function getSeaFogIntensity(time) {
    const elapsed = Math.max(0, time - fogStartTime);
    const fogScale =
      currentLevel === 5
        ? getLevelFiveFogScale(elapsed)
        : currentLevel === 4
          ? getLevelFourFogScale(elapsed)
          : 1;
    let clearVisibility = 1;

    for (const layer of getActiveFogLayers()) {
      const left = getFogLayerLeft(layer, elapsed);
      const localX = CALIPER_CENTER_X - left;
      if (localX < 0 || localX > layer.width) {
        continue;
      }

      const edgeDistance = Math.min(localX, layer.width - localX);
      const fadeDistance = Math.max(1, layer.width * 0.16);
      const edgeRatio = Math.max(0, Math.min(1, edgeDistance / fadeDistance));
      const horizontalFade = edgeRatio * edgeRatio * (3 - 2 * edgeRatio);
      const fogCenterY = getFogLayerCenterY(layer, localX, elapsed);
      const verticalRange = layer.height * 0.5 + 22;
      const verticalFade = Math.max(
        0,
        1 - Math.abs(280 - fogCenterY) / verticalRange,
      );
      const depth =
        currentLevel === 3 || currentLevel === 4 || currentLevel === 5
          ? layer.depth
          : 1;
      const layerIntensity = Math.min(
        0.8,
        layer.opacity * depth * fogScale * 2.1 * horizontalFade * verticalFade,
      );
      clearVisibility *= 1 - layerIntensity;
    }

    return 1 - clearVisibility;
  }

  function updateFogIndicator(intensity) {
    const percent = Math.round(intensity * 100);
    const percentBucket = Math.round(percent / 5) * 5;
    const isFoggy = intensity >= FOG_VISIBILITY_THRESHOLD;

    const advancedVisibility =
      currentLevel === 3 || currentLevel === 4 || currentLevel === 5;
    if (advancedVisibility) {
      const severity =
        intensity < 0.08 ? "clear" : intensity < 0.38 ? "moderate" : "poor";
      fogIndicator.classList.toggle("is-clear", severity === "clear");
      fogIndicator.classList.toggle("is-moderate", severity === "moderate");
      fogIndicator.classList.toggle("is-poor", severity === "poor");
      fogIndicator.classList.toggle("is-foggy", severity !== "clear");
      if (severity !== lastFogSeverity) {
        fogStatus.textContent =
          severity === "clear"
            ? "Visibility clear · full sight"
            : severity === "moderate"
              ? "Moderate fog · targets remain visible"
              : "Dense fog · low visibility";
        lastFogSeverity = severity;
      }
    } else {
      fogIndicator.classList.remove("is-clear", "is-moderate", "is-poor");
    }

    if (percentBucket !== lastFogPercentBucket) {
      const displayedPercent = advancedVisibility
        ? 100 - percentBucket
        : percentBucket;
      fogIntensityValue.textContent = `${displayedPercent}%`;
      fogMeter.setAttribute("aria-valuenow", String(displayedPercent));
      fogMeter.setAttribute(
        "aria-valuetext",
        advancedVisibility
          ? `${displayedPercent}% visibility; ${fogStatus.textContent}`
          : `${percentBucket}% fog intensity`,
      );
      fogMeterFill.style.width = `${displayedPercent}%`;
      lastFogPercentBucket = percentBucket;
    }

    if (!advancedVisibility && isFoggy !== lastFogMode) {
      fogIndicator.classList.toggle("is-foggy", isFoggy);
      fogStatus.textContent = isFoggy
        ? "Fog crossing caliper · visibility reduced"
        : "Fog cleared · full visibility restored";
      lastFogMode = isFoggy;
    }
  }

  function drawSeaFogLayer(layer, time) {
    const elapsed = Math.max(0, time - fogStartTime);
    const left = getFogLayerLeft(layer, elapsed);
    const right = left + layer.width;
    if (right <= 0 || left >= CANVAS_WIDTH) {
      return;
    }

    const step = 24;
    const depth =
      currentLevel === 3 || currentLevel === 4 || currentLevel === 5
        ? layer.depth
        : 1;
    const fogScale =
      currentLevel === 5
        ? getLevelFiveFogScale(elapsed)
        : currentLevel === 4
          ? getLevelFourFogScale(elapsed)
          : 1;
    context.save();
    context.globalCompositeOperation = "screen";
    context.globalAlpha = layer.opacity * depth * fogScale;
    context.shadowColor = "rgb(187 220 230 / 38%)";
    context.shadowBlur =
      currentLevel === 3 || currentLevel === 4 || currentLevel === 5
        ? 5 + depth * 6
        : 0;
    context.beginPath();
    for (let localX = 0; localX <= layer.width; localX += step) {
      const centerY = getFogLayerCenterY(layer, localX, elapsed);
      const ripple = Math.sin(localX * 0.031 + elapsed * 0.9) * 3;
      const top = centerY - layer.height * 0.43 + ripple;
      if (localX === 0) {
        context.moveTo(left, top);
      } else {
        context.lineTo(left + localX, top);
      }
    }

    const lastSampleX = Math.floor(layer.width / step) * step;
    if (lastSampleX < layer.width) {
      const finalCenterY = getFogLayerCenterY(layer, layer.width, elapsed);
      const finalRipple =
        Math.sin(layer.width * 0.031 + elapsed * 0.9) * 3;
      context.lineTo(
        right,
        finalCenterY - layer.height * 0.43 + finalRipple,
      );
      context.lineTo(
        right,
        finalCenterY + layer.height * 0.43 + finalRipple * 0.7,
      );
    }

    for (let localX = lastSampleX; localX >= 0; localX -= step) {
      const centerY = getFogLayerCenterY(layer, localX, elapsed);
      const ripple = Math.sin(localX * 0.031 + elapsed * 0.9) * 3;
      context.lineTo(
        left + localX,
        centerY + layer.height * 0.43 + ripple * 0.7,
      );
    }
    context.closePath();

    const fogGradient = context.createLinearGradient(left, 0, right, 0);
    fogGradient.addColorStop(0, "rgb(191 222 229 / 0%)");
    fogGradient.addColorStop(0.16, "rgb(191 222 229 / 38%)");
    fogGradient.addColorStop(0.5, "rgb(211 232 233 / 76%)");
    fogGradient.addColorStop(0.84, "rgb(191 222 229 / 38%)");
    fogGradient.addColorStop(1, "rgb(191 222 229 / 0%)");
    context.fillStyle = fogGradient;
    context.fill();
    context.restore();
  }

  function drawSeaFog(time) {
    for (const layer of getActiveFogLayers()) {
      drawSeaFogLayer(layer, time);
    }
  }

  function drawFogParticles(time, intensity) {
    if (intensity < 0.04) {
      return;
    }

    context.save();
    context.globalCompositeOperation = "screen";
    for (const particle of fogParticles) {
      const x = positiveModulo(
        particle.x + time * particle.drift,
        CANVAS_WIDTH + 24,
      ) - 12;
      const y =
        particle.y +
        Math.sin(time * 0.7 + particle.phase) * 5 +
        Math.cos(time * 0.31 + particle.phase) * 2;
      const opacity = Math.min(0.2, (0.035 + intensity * 0.16) * particle.depth);
      const radius = particle.radius * (0.8 + intensity * 0.35);

      context.globalAlpha = opacity;
      context.fillStyle = "#d7f0ed";
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawBridgeFogDepth(time, intensity) {
    if (intensity < 0.035) {
      return;
    }

    const breath = 0.9 + Math.sin(time * 0.58) * 0.1;
    const hazeOpacity = Math.min(0.12, (0.025 + intensity * 0.16) * breath);
    const haze = context.createRadialGradient(
      CALIPER_CENTER_X,
      280,
      24,
      CALIPER_CENTER_X,
      280,
      310,
    );
    haze.addColorStop(0, `rgb(160 224 224 / ${hazeOpacity})`);
    haze.addColorStop(0.48, `rgb(155 209 221 / ${hazeOpacity * 0.58})`);
    haze.addColorStop(1, "rgb(155 209 221 / 0%)");

    context.save();
    context.globalCompositeOperation = "screen";
    context.fillStyle = haze;
    context.fillRect(160, 224, 640, 118);
    context.globalAlpha = Math.min(0.16, intensity * 0.22);
    context.strokeStyle = "#b7e6e1";
    context.lineWidth = 1.2;
    context.beginPath();
    context.moveTo(196, 288 + Math.sin(time * 0.7) * 5);
    context.quadraticCurveTo(
      CALIPER_CENTER_X,
      274 + Math.cos(time * 0.56) * 7,
      764,
      290 + Math.sin(time * 0.64 + 1) * 5,
    );
    context.stroke();
    if (currentLevel === 5) {
      context.globalAlpha = Math.min(0.12, intensity * 0.14);
      context.strokeStyle = "#ffe6a0";
      context.lineWidth = 0.9;
      context.beginPath();
      context.moveTo(214, 304 + Math.sin(time * 0.52 + 1) * 4);
      context.quadraticCurveTo(
        CALIPER_CENTER_X,
        315 + Math.sin(time * 0.48) * 5,
        746,
        302 + Math.cos(time * 0.57) * 4,
      );
      context.stroke();
    }
    context.restore();
  }

  function drawFogBeaconScatter(intensity, beamAngle) {
    const downwardAngle = Math.sin(beamAngle);
    if (intensity < 0.04 || downwardAngle <= 0.12) {
      return;
    }

    const scatterY = 278;
    const distance = (scatterY - LANTERN_Y) / downwardAngle;
    const scatterX = LIGHTHOUSE_X + Math.cos(beamAngle) * distance;
    if (scatterX < 0 || scatterX > CANVAS_WIDTH) {
      return;
    }

    const bridgeGlow = currentLevel === 5 ? 1.28 : currentLevel === 4 ? 1.18 : 1;
    const radius = 38 + intensity * 44 * bridgeGlow;
    const glow = context.createRadialGradient(
      scatterX,
      scatterY,
      2,
      scatterX,
      scatterY,
      radius,
    );
    glow.addColorStop(
      0,
      `rgb(255 226 166 / ${Math.min(0.3, intensity * 0.22 * bridgeGlow)})`,
    );
    glow.addColorStop(
      0.38,
      `rgb(157 225 238 / ${Math.min(0.2, intensity * 0.12 * bridgeGlow)})`,
    );
    glow.addColorStop(1, "rgb(157 225 238 / 0%)");

    context.save();
    context.globalCompositeOperation = "screen";
    context.fillStyle = glow;
    context.fillRect(
      scatterX - radius,
      scatterY - radius,
      radius * 2,
      radius * 2,
    );
    context.restore();
  }

  function drawPrismRefraction(time, intensity) {
    const left = CALIPER_CENTER_X - 245;
    const right = CALIPER_CENTER_X + 245;
    const advancedRefraction =
      currentLevel === 3 || currentLevel === 4 || currentLevel === 5;
    const lineCount = currentLevel === 5 ? 6 : currentLevel === 4 ? 5 : advancedRefraction ? 4 : 3;
    const smoothIntensity = intensity * intensity * (3 - 2 * intensity);
    const effectStrength = advancedRefraction
      ? Math.min(currentLevel === 5 ? 0.3 : currentLevel === 4 ? 0.28 : 0.24, smoothIntensity * 0.42)
      : Math.min(0.28, intensity * 0.48);

    context.save();
    context.beginPath();
    context.rect(left, 242, right - left, 66);
    context.clip();
    context.globalCompositeOperation = "screen";

    for (let index = 0; index < lineCount; index += 1) {
      context.globalAlpha = effectStrength * (index === 1 ? 0.85 : 0.58);
      context.strokeStyle =
        index === 0
          ? "#88e9f4"
          : index === 1
            ? "#f4d88f"
            : index === 2
              ? "#e5a9dc"
              : index === 3
                ? "#b8c8ff"
                : "#95ebd6";
      context.lineWidth =
        index === 1 ? 1.8 : advancedRefraction ? 1 : 1.2;
      context.beginPath();
      for (let x = left; x <= right; x += 16) {
        const wave =
          Math.sin((x - CALIPER_CENTER_X) * 0.026 + time * 4.2 + index) *
          (advancedRefraction ? 1.2 + intensity * (currentLevel === 5 ? 2.7 : 2.2) : 1.5 + intensity * 3);
        const y = 266 + index * (currentLevel === 5 ? 2.7 : advancedRefraction ? 3 : 4) + wave;
        if (x === left) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }
      context.stroke();
    }

    context.globalAlpha = effectStrength * 0.7;
    context.strokeStyle = "#a7e6ee";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(CALIPER_CENTER_X - 32, 250);
    context.lineTo(CALIPER_CENTER_X + 38, 274);
    context.lineTo(CALIPER_CENTER_X + 96, 255);
    context.stroke();

    if (advancedRefraction) {
      context.globalAlpha = effectStrength * 0.38;
      context.strokeStyle = "#f0c8e8";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(left + 28, 246);
      context.quadraticCurveTo(CALIPER_CENTER_X, 252, right - 24, 247);
      context.moveTo(left + 42, 302);
      context.quadraticCurveTo(CALIPER_CENTER_X, 296, right - 34, 301);
      context.stroke();
    }
    context.restore();
  }

  function drawDistantCoast() {
    context.beginPath();
    context.moveTo(0, HORIZON_Y + 12);
    context.lineTo(0, CANVAS_HEIGHT * 0.49);
    context.lineTo(CANVAS_WIDTH * 0.08, CANVAS_HEIGHT * 0.43);
    context.lineTo(CANVAS_WIDTH * 0.18, CANVAS_HEIGHT * 0.51);
    context.lineTo(CANVAS_WIDTH * 0.29, CANVAS_HEIGHT * 0.39);
    context.lineTo(CANVAS_WIDTH * 0.4, CANVAS_HEIGHT * 0.52);
    context.lineTo(CANVAS_WIDTH * 0.51, CANVAS_HEIGHT * 0.46);
    context.lineTo(CANVAS_WIDTH * 0.63, CANVAS_HEIGHT * 0.56);
    context.lineTo(CANVAS_WIDTH * 0.75, CANVAS_HEIGHT * 0.48);
    context.lineTo(CANVAS_WIDTH * 0.86, CANVAS_HEIGHT * 0.54);
    context.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT * 0.44);
    context.lineTo(CANVAS_WIDTH, HORIZON_Y + 12);
    context.closePath();
    context.fillStyle = "#142943";
    context.fill();

    context.beginPath();
    context.moveTo(0, HORIZON_Y + 18);
    context.lineTo(0, CANVAS_HEIGHT * 0.57);
    context.quadraticCurveTo(CANVAS_WIDTH * 0.15, CANVAS_HEIGHT * 0.51, CANVAS_WIDTH * 0.28, CANVAS_HEIGHT * 0.59);
    context.quadraticCurveTo(CANVAS_WIDTH * 0.42, CANVAS_HEIGHT * 0.54, CANVAS_WIDTH * 0.55, CANVAS_HEIGHT * 0.6);
    context.quadraticCurveTo(CANVAS_WIDTH * 0.7, CANVAS_HEIGHT * 0.53, CANVAS_WIDTH, CANVAS_HEIGHT * 0.59);
    context.lineTo(CANVAS_WIDTH, HORIZON_Y + 18);
    context.closePath();
    context.fillStyle = "#19344b";
    context.fill();
  }

  function drawOcean(time) {
    context.fillStyle = oceanGradient;
    context.fillRect(0, HORIZON_Y, CANVAS_WIDTH, CANVAS_HEIGHT - HORIZON_Y);

    drawWaveSurface(time, HORIZON_Y + 19, 5, 0.017, 0.8, "#16465e");
    drawWaveSurface(time, CANVAS_HEIGHT * 0.76, 7, 0.021, -0.65, "#103a53");
    drawWaveSurface(time, CANVAS_HEIGHT * 0.86, 6, 0.024, 0.95, "#0a2b43");

    drawWaveLine(time, HORIZON_Y + 22, 4, 0.021, 1.1, "rgb(153 203 207 / 30%)");
    drawWaveLine(time, CANVAS_HEIGHT * 0.72, 6, 0.018, -0.75, "rgb(111 177 190 / 26%)");
    drawWaveLine(time, CANVAS_HEIGHT * 0.81, 5, 0.025, 0.9, "rgb(117 182 188 / 20%)");
    drawWaveLine(time, CANVAS_HEIGHT * 0.92, 4, 0.03, -1.05, "rgb(112 169 182 / 18%)");
  }

  function drawWaveSurface(time, baseY, amplitude, frequency, speed, color) {
    context.beginPath();
    context.moveTo(0, CANVAS_HEIGHT);

    for (let x = 0; x <= CANVAS_WIDTH; x += 12) {
      const y = baseY + Math.sin(x * frequency + time * speed) * amplitude;
      context.lineTo(x, y);
    }

    context.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
    context.closePath();
    context.fillStyle = color;
    context.fill();
  }

  function drawWaveLine(time, baseY, amplitude, frequency, speed, color) {
    context.beginPath();

    for (let x = 0; x <= CANVAS_WIDTH; x += 12) {
      const y = baseY + Math.sin(x * frequency + time * speed) * amplitude;
      if (x === 0) {
        context.moveTo(x, y);
      } else {
        context.lineTo(x, y);
      }
    }

    context.strokeStyle = color;
    context.lineWidth = 1;
    context.stroke();
  }

  function drawBeaconBeam(time) {
    const angle = Math.PI - Math.sin(time * 0.24) * 0.9;
    const beaconPulse =
      currentLevel === 5 && levelFiveCompleted
        ? 0.5 + Math.sin(time * 3) * 0.5
        : 0;

    context.save();
    context.globalCompositeOperation = "screen";
    context.translate(LIGHTHOUSE_X, LANTERN_Y);
    context.rotate(angle);

    const beamGradient = context.createLinearGradient(0, 0, BEAM_LENGTH, 0);
    beamGradient.addColorStop(
      0,
      `rgb(255 224 143 / ${38 + beaconPulse * 22}%)`,
    );
    beamGradient.addColorStop(
      0.16,
      `rgb(255 218 132 / ${20 + beaconPulse * 16}%)`,
    );
    beamGradient.addColorStop(
      0.72,
      `rgb(255 218 132 / ${5 + beaconPulse * 8}%)`,
    );
    beamGradient.addColorStop(1, "rgb(255 218 132 / 0%)");

    context.beginPath();
    context.moveTo(0, 0);
    context.arc(0, 0, BEAM_LENGTH, -0.095, 0.095);
    context.closePath();
    context.fillStyle = beamGradient;
    context.fill();
    context.restore();

    return angle;
  }

  function drawLightReflection(time, beamAngle, fogIntensity = 0) {
    const downwardAngle = Math.sin(beamAngle);
    if (downwardAngle <= 0.12) {
      return;
    }

    const distance = (HORIZON_Y - LANTERN_Y) / downwardAngle;
    const reflectionX = LIGHTHOUSE_X + Math.cos(beamAngle) * distance;
    if (reflectionX < -40 || reflectionX > CANVAS_WIDTH + 40) {
      return;
    }

    const fogReflection = currentLevel === 3 || currentLevel === 4 || currentLevel === 5;
    const victoryShimmer =
      currentLevel === 5 && levelFiveCompleted
        ? 0.5 + Math.sin(time * 2.4) * 0.5
        : 0;
    const reflectionWidth =
      (fogReflection ? 38 + fogIntensity * 12 : 38) + victoryShimmer * 12;
    const hazeGlow =
      (fogReflection ? Math.min(0.1, fogIntensity * 0.14) : 0) +
      victoryShimmer * 0.05;
    const reflection = context.createLinearGradient(
      reflectionX - reflectionWidth,
      0,
      reflectionX + reflectionWidth,
      0,
    );
    reflection.addColorStop(0, "rgb(255 206 103 / 0%)");
    reflection.addColorStop(0.5, `rgb(255 210 119 / ${0.18 + hazeGlow})`);
    reflection.addColorStop(1, "rgb(255 206 103 / 0%)");
    context.fillStyle = reflection;
    context.fillRect(
      reflectionX - reflectionWidth,
      HORIZON_Y,
      reflectionWidth * 2,
      CANVAS_HEIGHT - HORIZON_Y,
    );

    for (let index = 0; index < 15; index += 1) {
      const y = HORIZON_Y + 18 + index * 10;
      const shimmer = Math.sin(time * 3.2 + index * 1.7);
      const width = 7 + (shimmer + 1) * 8;
      const drift = Math.sin(time * 1.8 + index) * (5 + index);
      const glimmerBoost =
        (fogReflection ? Math.min(0.05, fogIntensity * 0.07) : 0) +
        victoryShimmer * 0.06;
      context.fillStyle = `rgba(255, 219, 143, ${0.07 + (shimmer + 1) * 0.035 + glimmerBoost})`;
      context.fillRect(reflectionX + drift - width / 2, y, width, 1.5);
    }
  }

  function drawRockyCoast() {
    context.beginPath();
    context.moveTo(CANVAS_WIDTH * 0.55, CANVAS_HEIGHT * 0.82);
    context.lineTo(CANVAS_WIDTH * 0.6, CANVAS_HEIGHT * 0.77);
    context.lineTo(CANVAS_WIDTH * 0.65, CANVAS_HEIGHT * 0.75);
    context.lineTo(CANVAS_WIDTH * 0.7, CANVAS_HEIGHT * 0.78);
    context.lineTo(CANVAS_WIDTH * 0.75, CANVAS_HEIGHT * 0.74);
    context.lineTo(CANVAS_WIDTH * 0.81, CANVAS_HEIGHT * 0.78);
    context.lineTo(CANVAS_WIDTH * 0.87, CANVAS_HEIGHT * 0.75);
    context.lineTo(CANVAS_WIDTH * 0.93, CANVAS_HEIGHT * 0.79);
    context.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT * 0.73);
    context.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT);
    context.lineTo(CANVAS_WIDTH * 0.55, CANVAS_HEIGHT);
    context.closePath();
    context.fillStyle = "#10283a";
    context.fill();

    context.beginPath();
    context.moveTo(CANVAS_WIDTH * 0.57, CANVAS_HEIGHT * 0.84);
    context.quadraticCurveTo(CANVAS_WIDTH * 0.72, CANVAS_HEIGHT * 0.8, CANVAS_WIDTH * 0.85, CANVAS_HEIGHT * 0.83);
    context.quadraticCurveTo(CANVAS_WIDTH * 0.93, CANVAS_HEIGHT * 0.81, CANVAS_WIDTH, CANVAS_HEIGHT * 0.84);
    context.strokeStyle = "rgb(91 126 139 / 34%)";
    context.lineWidth = 2;
    context.stroke();

    for (let index = 0; index < 8; index += 1) {
      const x = CANVAS_WIDTH * 0.61 + index * 45;
      const y = CANVAS_HEIGHT * (0.84 + (index % 3) * 0.035);
      context.beginPath();
      context.ellipse(x, y, 13 + (index % 2) * 5, 6, -0.15, 0, Math.PI * 2);
      context.fillStyle = index % 2 === 0 ? "#1b3949" : "#163143";
      context.fill();
    }
  }

  function drawLighthouse() {
    const towerTop = CANVAS_HEIGHT * 0.3;
    const towerBase = CANVAS_HEIGHT * 0.77;

    context.fillStyle = beaconGlow;
    context.fillRect(LIGHTHOUSE_X - 58, LANTERN_Y - 58, 116, 116);

    context.beginPath();
    context.moveTo(LIGHTHOUSE_X - 37, towerBase);
    context.lineTo(LIGHTHOUSE_X - 19, towerTop);
    context.lineTo(LIGHTHOUSE_X + 19, towerTop);
    context.lineTo(LIGHTHOUSE_X + 37, towerBase);
    context.closePath();
    context.fillStyle = "#e4dfce";
    context.fill();
    context.strokeStyle = "#a7b7b8";
    context.lineWidth = 1.5;
    context.stroke();

    drawTowerStripe(towerTop + (towerBase - towerTop) * 0.43, 14, "#a9554e", towerTop, towerBase);
    drawTowerStripe(towerTop + (towerBase - towerTop) * 0.77, 14, "#a9554e", towerTop, towerBase);

    context.fillStyle = "#1b3446";
    context.fillRect(LIGHTHOUSE_X - 8, towerBase - 36, 16, 36);
    context.beginPath();
    context.arc(LIGHTHOUSE_X, towerBase - 36, 8, Math.PI, 0);
    context.fill();

    drawLanternRoom();
  }

  function drawLevelFiveBeaconAura(time) {
    const activation = levelFiveCompleted ? 1 : 0;
    const pulse = 0.5 + Math.sin(time * (activation ? 2.6 : 1.1)) * 0.5;
    const radius = 48 + activation * 22 + pulse * (activation ? 9 : 4);
    const glow = context.createRadialGradient(
      LIGHTHOUSE_X,
      LANTERN_Y,
      1,
      LIGHTHOUSE_X,
      LANTERN_Y,
      radius,
    );
    glow.addColorStop(0, `rgba(255, 237, 175, ${0.32 + activation * 0.2})`);
    glow.addColorStop(0.24, `rgba(255, 211, 119, ${0.18 + pulse * 0.08})`);
    glow.addColorStop(1, "rgba(255, 211, 119, 0)");

    context.save();
    context.globalCompositeOperation = "screen";
    context.fillStyle = glow;
    context.fillRect(
      LIGHTHOUSE_X - radius,
      LANTERN_Y - radius,
      radius * 2,
      radius * 2,
    );
    context.globalAlpha = 0.18 + activation * (0.14 + pulse * 0.1);
    context.strokeStyle = "#ffe6a0";
    context.lineWidth = activation ? 1.6 : 1;
    context.beginPath();
    context.ellipse(
      LIGHTHOUSE_X,
      LANTERN_Y,
      radius * 0.72,
      radius * 0.42,
      time * 0.035,
      0,
      Math.PI * 2,
    );
    context.stroke();
    context.restore();
  }

  function drawTowerStripe(y, thickness, color, towerTop, towerBase) {
    const topHalfWidth = 19 + ((y - towerTop) / (towerBase - towerTop)) * 18;
    const bottomHalfWidth = 19 + ((y + thickness - towerTop) / (towerBase - towerTop)) * 18;

    context.beginPath();
    context.moveTo(LIGHTHOUSE_X - topHalfWidth, y);
    context.lineTo(LIGHTHOUSE_X + topHalfWidth, y);
    context.lineTo(LIGHTHOUSE_X + bottomHalfWidth, y + thickness);
    context.lineTo(LIGHTHOUSE_X - bottomHalfWidth, y + thickness);
    context.closePath();
    context.fillStyle = color;
    context.fill();
  }

  function drawLanternRoom() {
    const galleryY = CANVAS_HEIGHT * 0.295;

    context.fillStyle = "#253b4c";
    context.fillRect(LIGHTHOUSE_X - 48, galleryY, 96, 7);
    context.strokeStyle = "#d7d1c1";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(LIGHTHOUSE_X - 39, galleryY);
    context.lineTo(LIGHTHOUSE_X - 39, galleryY - 13);
    context.lineTo(LIGHTHOUSE_X + 39, galleryY - 13);
    context.lineTo(LIGHTHOUSE_X + 39, galleryY);
    context.stroke();

    context.fillStyle = "#263d4c";
    context.fillRect(LIGHTHOUSE_X - 29, LANTERN_Y - 16, 58, 34);
    context.fillStyle = "#ffd77e";
    context.fillRect(LIGHTHOUSE_X - 22, LANTERN_Y - 10, 44, 23);
    context.fillStyle = "#344c5c";
    context.fillRect(LIGHTHOUSE_X - 5, LANTERN_Y - 10, 4, 23);
    context.fillRect(LIGHTHOUSE_X + 10, LANTERN_Y - 10, 4, 23);
    context.strokeStyle = "#d8d1bc";
    context.lineWidth = 2;
    context.strokeRect(LIGHTHOUSE_X - 29, LANTERN_Y - 16, 58, 34);

    context.beginPath();
    context.moveTo(LIGHTHOUSE_X - 35, LANTERN_Y - 16);
    context.lineTo(LIGHTHOUSE_X, LANTERN_Y - 34);
    context.lineTo(LIGHTHOUSE_X + 35, LANTERN_Y - 16);
    context.closePath();
    context.fillStyle = "#9d514a";
    context.fill();

    context.fillStyle = "#edc777";
    context.fillRect(LIGHTHOUSE_X - 7, LANTERN_Y - 39, 14, 5);
    context.fillRect(LIGHTHOUSE_X - 2, LANTERN_Y - 45, 4, 6);
  }

  function drawExplorer() {
    const idleBob =
      gameState === GAME_STATE.PLAYING && !player.walking
        ? Math.sin(player.idleTime * 2.2) * 1.5
        : 0;
    const step = player.walking ? Math.sin(player.walkCycle) : 0;
    const walkBob = player.walking ? Math.abs(step) * 1.8 : 0;
    const legSwing = player.walking ? step * 0.38 : 0;
    const armSwing =
      player.walking ? Math.sin(player.walkCycle + Math.PI) * 0.38 : Math.sin(player.idleTime * 1.6) * 0.035;

    context.beginPath();
    context.ellipse(player.x, player.groundY + 2, 23, 5, 0, 0, Math.PI * 2);
    context.fillStyle = "rgb(3 16 28 / 45%)";
    context.fill();

    context.save();
    context.translate(player.x, player.groundY - idleBob - walkBob);
    context.scale(player.facing, 1);

    drawExplorerBackpack();
    drawExplorerLeg(-8, legSwing);
    drawExplorerLeg(7, -legSwing);
    drawExplorerArm(-1, -armSwing);
    drawExplorerJacket();
    drawExplorerArm(1, armSwing);
    drawExplorerHead();

    context.restore();
  }

  function drawExplorerBackpack() {
    context.fillStyle = "#75513b";
    context.beginPath();
    context.rect(-25, -61, 15, 25);
    context.fill();
    context.fillStyle = "#98704a";
    context.beginPath();
    context.rect(-24, -55, 13, 8);
    context.fill();
    context.strokeStyle = "#d0a35e";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(-23, -61);
    context.lineTo(-11, -61);
    context.stroke();
  }

  function drawExplorerLeg(x, swing) {
    context.save();
    context.translate(x, -37);
    context.rotate(swing);

    context.beginPath();
    context.moveTo(-5, 0);
    context.lineTo(5, 0);
    context.lineTo(6, 20);
    context.lineTo(4, 25);
    context.lineTo(-5, 25);
    context.closePath();
    context.fillStyle = "#76513d";
    context.fill();

    context.fillStyle = "#5a3c30";
    context.beginPath();
    context.moveTo(-7, 20);
    context.lineTo(5, 20);
    context.lineTo(7, 26);
    context.lineTo(13, 29);
    context.lineTo(12, 33);
    context.lineTo(-8, 33);
    context.closePath();
    context.fill();
    context.fillStyle = "#b18a60";
    context.fillRect(-4, 23, 8, 2);

    context.restore();
  }

  function drawExplorerArm(side, swing) {
    context.save();
    context.translate(side * 11, -58);
    context.rotate(swing * side);
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(side * 3, 15);
    context.strokeStyle = "#246b99";
    context.lineWidth = 8;
    context.lineCap = "round";
    context.stroke();
    context.beginPath();
    context.arc(side * 3, 17, 4, 0, Math.PI * 2);
    context.fillStyle = "#edbd91";
    context.fill();
    context.restore();
  }

  function drawExplorerJacket() {
    context.fillStyle = "#266f9f";
    context.beginPath();
    context.moveTo(-13, -64);
    context.lineTo(-9, -70);
    context.lineTo(9, -70);
    context.lineTo(14, -63);
    context.lineTo(12, -37);
    context.lineTo(-12, -37);
    context.closePath();
    context.fill();

    context.fillStyle = "#1b527a";
    context.fillRect(-2, -67, 3, 28);
    context.fillStyle = "#edc777";
    context.beginPath();
    context.moveTo(-6, -69);
    context.lineTo(0, -62);
    context.lineTo(-5, -56);
    context.lineTo(-10, -65);
    context.closePath();
    context.fill();
    context.beginPath();
    context.moveTo(5, -69);
    context.lineTo(0, -62);
    context.lineTo(6, -56);
    context.lineTo(10, -65);
    context.closePath();
    context.fill();
    context.fillStyle = "#d9e3dc";
    context.fillRect(-10, -46, 20, 2);
  }

  function drawExplorerHead() {
    context.beginPath();
    context.arc(-12, -77, 4, 0, Math.PI * 2);
    context.arc(12, -77, 4, 0, Math.PI * 2);
    context.fillStyle = "#d99f78";
    context.fill();

    context.beginPath();
    context.arc(0, -78, 13, 0, Math.PI * 2);
    context.fillStyle = "#f0c49d";
    context.fill();

    context.beginPath();
    context.moveTo(-12, -81);
    context.quadraticCurveTo(-12, -96, 1, -96);
    context.quadraticCurveTo(13, -94, 13, -82);
    context.lineTo(7, -85);
    context.lineTo(2, -82);
    context.lineTo(-4, -85);
    context.lineTo(-9, -81);
    context.closePath();
    context.fillStyle = "#51372d";
    context.fill();

    context.fillStyle = "#2e2a28";
    context.beginPath();
    context.arc(-4, -78, 1.35, 0, Math.PI * 2);
    context.arc(5, -78, 1.35, 0, Math.PI * 2);
    context.fill();

    context.beginPath();
    context.arc(3, -72, 3.5, 0.15, 1.35);
    context.strokeStyle = "#a85c4a";
    context.lineWidth = 1.4;
    context.stroke();

    context.fillStyle = "#327ba3";
    context.beginPath();
    context.ellipse(0, -91, 13, 4, -0.05, Math.PI, Math.PI * 2);
    context.fill();
    context.fillRect(-5, -98, 12, 7);
    context.fillStyle = "#edc777";
    context.fillRect(2, -96, 3, 3);
  }

  function drawCanvasMessage(message, y = CANVAS_HEIGHT / 2, fontSize = 42) {
    context.save();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#edc777";
    context.font = `600 ${fontSize}px Georgia, 'Times New Roman', serif`;
    context.shadowColor = "rgb(3 16 28 / 90%)";
    context.shadowBlur = 14;
    context.fillText(message, CANVAS_WIDTH / 2, y);
    context.restore();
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
      setGameStatus("Ready to Measure?");
    }
  }

  function showLevelThreeIntro() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 2) {
      return;
    }

    completionScreen.hidden = true;
    levelIntroScreen.hidden = false;
    beginLevelThreeButton.focus();
  }

  function showLevelFourIntro() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 3) {
      return;
    }

    completionScreen.hidden = true;
    levelIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = false;
    beginLevelFourButton.focus();
  }

  function showLevelFiveIntro() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 4) {
      return;
    }

    completionScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = false;
    beginLevelFiveButton.focus();
  }

  function startLevelThree() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 2) {
      return;
    }

    currentLevel = 3;
    gameState = GAME_STATE.PLAYING;
    clearMovementInputs();
    currentPartIndex = 0;
    completedLevel3Objectives.clear();
    partTransitioning = true;
    partArrivalProgress = 0;
    jawOpeningMm = level3Objectives[0].widthMm + 1.5;
    renderedJawOpeningMm = jawOpeningMm;
    fogStartTime = animationTime;
    lastFogMode = false;
    lastFogSeverity = "clear";
    lastFogPercentBucket = -1;
    fogIndicator.hidden = false;
    fogIndicator.classList.remove(
      "is-clear",
      "is-foggy",
      "is-moderate",
      "is-poor",
    );
    fogStatus.textContent = "Visibility clear";
    fogIndicatorLabel.textContent = "Visibility";
    fogMeter.setAttribute("aria-label", "Sea-fog visibility");
    fogIntensityValue.textContent = "100%";
    fogMeter.setAttribute("aria-valuenow", "100");
    fogMeter.setAttribute("aria-valuetext", "100% visibility; full sight");
    fogMeterFill.style.width = "100%";
    levelValue.textContent = `Level ${currentLevel} / 5`;
    missionName.textContent = "Sea Fog Mission";
    canvas.setAttribute(
      "aria-label",
      "Animated coastal lighthouse with Level 3 sea fog, prisms, and explorer",
    );
    trainingPanel.setAttribute("aria-label", "Level 3 Sea Fog Mission");
    trainingPanel.classList.remove("is-level-four");
    trainingPanel.classList.remove("is-level-five");
    trainingPanel.classList.add("is-level-three");
    trainingEyebrow.textContent = "Level 3 Objective";
    trainingTitle.textContent = "Sea Fog Mission";
    trainingObjective.textContent =
      "Measure each prism within its stated tolerance. Fog changes visibility only; targets remain exact.";
    partIdentityLabel.textContent = "Incoming sea-fog prism";
    polarityPanel.hidden = true;
    completionScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    levelIntroScreen.hidden = true;
    trainingPanel.hidden = false;
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    measurementResult.hidden = true;
    measurementResult.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.textContent =
      "Watch the visibility meter, then measure the incoming prism to its exact tolerance.";
    remainingSeconds = 120;
    renderTimer();
    updateLevelProgress(0);
    pauseButton.hidden = false;
    pauseButton.textContent = "Pause";
    touchControls.hidden = false;
    renderTrainingReadouts();
    setCaliperControlsEnabled(true);
    setGameStatus("Sea Fog Mission: visibility is reduced, measurements remain exact.");
    jawDecreaseButton.focus();
    startCountdown();
    activateAudio(playPartArrivalSound);
  }

  function startLevelFour() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 3) {
      return;
    }

    currentLevel = 4;
    gameState = GAME_STATE.PLAYING;
    clearMovementInputs();
    level4AssemblyIndex = 0;
    level4ConnectionsInAssembly = 0;
    completedLevelFourConnections.clear();
    connectedLevelFourBlockIds.clear();
    selectedPolarityBlockIds = [];
    measuredPolarityBlockIds = new Set();
    activePolarityBlockId = null;
    polarityBridgeAnimating = false;
    completedBridges.replaceChildren();
    fogStartTime = animationTime;
    lastFogMode = false;
    lastFogSeverity = "clear";
    lastFogPercentBucket = -1;
    fogIndicator.hidden = false;
    fogIndicator.classList.remove(
      "is-clear",
      "is-foggy",
      "is-moderate",
      "is-poor",
    );
    fogStatus.textContent = "Visibility clear";
    fogIndicatorLabel.textContent = "Visibility";
    fogMeter.setAttribute("aria-label", "Sea-fog visibility");
    fogIntensityValue.textContent = "100%";
    fogMeter.setAttribute("aria-valuenow", "100");
    fogMeter.setAttribute("aria-valuetext", "100% visibility; full sight");
    fogMeterFill.style.width = "100%";
    levelValue.textContent = `Level ${currentLevel} / 5`;
    missionName.textContent = "Prism Bridge";
    caliperHelp.textContent =
      "Select two blocks · W/↑ close jaws · S/↓ open jaws · Enter measure · Join opposite signs";
    canvas.setAttribute(
      "aria-label",
      "Animated coastal lighthouse with Level 4 prism bridge assemblies, sea fog, and explorer",
    );
    trainingPanel.setAttribute("aria-label", "Level 4 Prism Bridge");
    trainingPanel.classList.remove("is-level-three");
    trainingPanel.classList.remove("is-level-five");
    trainingPanel.classList.add("is-level-four");
    trainingEyebrow.textContent = "Level 4 Objective";
    trainingTitle.textContent = "Prism Bridge";
    trainingObjective.textContent =
      "Measure each prism within its assembly tolerance, then connect the exact marked partners for both bridge links.";
    partIdentityLabel.textContent = "Selected assembly prism";
    polarityPanel.hidden = false;
    bridgeVisual.hidden = true;
    bridgeVisual.classList.remove("is-locking", "is-stable");
    completionScreen.hidden = true;
    levelIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    trainingPanel.hidden = false;
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    measurementResult.hidden = true;
    measurementResult.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.textContent =
      "Follow the required-link cards. Each pair must be measured accurately and matched by its Link number.";
    remainingSeconds = 180;
    renderTimer();
    updateLevelProgress(0);
    pauseButton.hidden = false;
    pauseButton.textContent = "Pause";
    touchControls.hidden = false;
    setGameStatus("Prism Bridge: measure, pair, and stabilize each assembly.");
    renderPolarityObjective();
    startCountdown();
    activateAudio(playPartArrivalSound);
  }

  function startLevelFive() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 4) {
      return;
    }

    currentLevel = 5;
    gameState = GAME_STATE.PLAYING;
    clearMovementInputs();
    level5AssemblyIndex = 0;
    levelFiveCompleted = false;
    completedLevelFiveConnections.clear();
    connectedLevelFiveBlockIds.clear();
    selectedPolarityBlockIds = [];
    measuredPolarityBlockIds = new Set();
    activePolarityBlockId = null;
    polarityBridgeAnimating = false;
    completedBridges.replaceChildren();
    fogStartTime = animationTime;
    lastFogMode = false;
    lastFogSeverity = "clear";
    lastFogPercentBucket = -1;
    fogIndicator.hidden = false;
    fogIndicator.classList.remove(
      "is-clear",
      "is-foggy",
      "is-moderate",
      "is-poor",
    );
    fogStatus.textContent = "Visibility clear";
    fogIndicatorLabel.textContent = "Visibility";
    fogMeter.setAttribute("aria-label", "Final challenge sea-fog visibility");
    fogIntensityValue.textContent = "100%";
    fogMeter.setAttribute("aria-valuenow", "100");
    fogMeter.setAttribute("aria-valuetext", "100% visibility; full sight");
    fogMeterFill.style.width = "100%";
    levelValue.textContent = `Level ${currentLevel} / 5`;
    missionName.textContent = "Final Lighthouse Challenge";
    caliperHelp.textContent =
      "W/↑ close jaws · S/↓ open jaws · Enter measure · Select and join named opposite partners";
    canvas.setAttribute(
      "aria-label",
      "Final lighthouse challenge with six prism bridge assemblies, moving sea fog, and explorer",
    );
    trainingPanel.setAttribute(
      "aria-label",
      "Level 5 Final Lighthouse Challenge",
    );
    trainingPanel.classList.remove("is-level-three", "is-level-four");
    trainingPanel.classList.add("is-level-five");
    trainingEyebrow.textContent = "Level 5 Objective";
    trainingTitle.textContent = "Final Lighthouse Challenge";
    trainingObjective.textContent =
      "Complete six measured opposite-polarity connections. Tolerances tighten at every assembly; fog affects visibility only.";
    partIdentityLabel.textContent = "Selected final-stage prism";
    polarityPanel.hidden = false;
    bridgeVisual.hidden = true;
    bridgeVisual.classList.remove("is-locking", "is-stable");
    completionScreen.hidden = true;
    levelIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    trainingPanel.hidden = false;
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    measurementResult.hidden = true;
    measurementResult.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.textContent =
      "Measure both named partners precisely, then stabilize each bridge.";
    remainingSeconds = 300;
    renderTimer();
    updateLevelProgress(0);
    pauseButton.hidden = false;
    pauseButton.textContent = "Pause";
    touchControls.hidden = false;
    setGameStatus(
      "Final Lighthouse Challenge: six precise bridges stand between you and the beacon.",
    );
    renderPolarityObjective();
    startCountdown();
    activateAudio(playPartArrivalSound);
  }

  function startLevelTwo() {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE || currentLevel !== 1) {
      return;
    }

    currentLevel = 2;
    gameState = GAME_STATE.PLAYING;
    currentPartIndex = 0;
    partTransitioning = false;
    level2ObjectiveIndex = 0;
    selectedPolarityBlockIds = [];
    measuredPolarityBlockIds = new Set();
    activePolarityBlockId = null;
    polarityBridgeAnimating = false;
    completedPolarityObjectives.clear();
    fogStartTime = animationTime;
    lastFogMode = false;
    lastFogSeverity = "clear";
    lastFogPercentBucket = -1;
    fogIndicator.hidden = false;
    fogIndicator.classList.remove(
      "is-clear",
      "is-foggy",
      "is-moderate",
      "is-poor",
    );
    fogStatus.textContent = "Visibility clear";
    fogIndicatorLabel.textContent = "Fog density";
    fogMeter.setAttribute("aria-label", "Sea-fog intensity");
    fogIntensityValue.textContent = "0%";
    fogMeter.setAttribute("aria-valuenow", "0");
    fogMeter.setAttribute("aria-valuetext", "0% fog intensity");
    fogMeterFill.style.width = "0%";
    levelValue.textContent = `Level ${currentLevel} / 5`;
    missionName.textContent = "Polarity Challenge";
    caliperHelp.textContent =
      "Move: A/D or arrows · Select blocks: Space · Close jaws: W/↑ · Open jaws: S/↓ · Measure: Enter";
    canvas.setAttribute(
      "aria-label",
      "Animated coastal lighthouse with Level 2 polarity blocks and explorer",
    );
    trainingPanel.setAttribute("aria-label", "Level 2 Polarity Challenge");
    trainingPanel.classList.remove("is-level-three");
    trainingPanel.classList.remove("is-level-four");
    trainingPanel.classList.remove("is-level-five");
    trainingEyebrow.textContent = "Level 2 Objective";
    trainingTitle.textContent = "Polarity Challenge";
    trainingObjective.textContent =
      "Measure two selected blocks within ±0.5 mm, then join opposite polarities.";
    partIdentityLabel.textContent = "Selected polarity block";
    polarityPanel.hidden = false;
    completedBridges.replaceChildren();
    bridgeVisual.hidden = true;
    bridgeVisual.classList.remove("is-locking", "is-stable");
    completionScreen.hidden = true;
    levelIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    trainingPanel.hidden = false;
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    measurementResult.hidden = true;
    measurementResult.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.textContent =
      "Measure both selected blocks, then join a positive and a negative block.";
    remainingSeconds = 120;
    renderTimer();
    updateLevelProgress(0);
    pauseButton.hidden = false;
    pauseButton.textContent = "Pause";
    touchControls.hidden = false;
    setGameStatus("Polarity Challenge: pair opposite blocks.");
    renderPolarityObjective();
    startCountdown();
    activateAudio(playPartArrivalSound);
  }

  function startGame() {
    if (gameState !== GAME_STATE.MENU) {
      return;
    }

    gameState = GAME_STATE.PLAYING;
    clearMovementInputs();
    currentPartIndex = 0;
    partTransitioning = false;
    jawOpeningMm = trainingParts[0].widthMm + 1.5;
    renderedJawOpeningMm = jawOpeningMm;
    partArrivalProgress = 0;
    updateLevelProgress(0);
    fogIndicator.hidden = true;
    fogIndicator.classList.remove("is-foggy");
    renderTrainingReadouts();
    setCaliperControlsEnabled(true);
    measurementResult.hidden = true;
    measurementResult.classList.remove("feedback-success", "feedback-error");
    trainingFeedback.classList.remove("feedback-success", "feedback-error");
    measuredWidthDisplay.classList.remove("jaw-adjusted");
    trainingPanel.classList.remove("is-paused");
    hud.classList.remove("is-paused");
    trainingPanel.classList.remove("is-level-three");
    trainingPanel.classList.remove("is-level-four");
    trainingPanel.classList.remove("is-level-five");
    trainingFeedback.textContent = "Adjust the jaws to the part width, then submit your measurement.";
    trainingPanel.hidden = false;
    polarityPanel.hidden = true;
    levelIntroScreen.hidden = true;
    levelFourIntroScreen.hidden = true;
    levelFiveIntroScreen.hidden = true;
    startButton.hidden = true;
    startScreen.hidden = true;
    pauseButton.hidden = false;
    touchControls.hidden = false;
    pauseButton.textContent = "Pause";
    setGameStatus("Mission in Progress");
    startCountdown();
    activateAudio(playPartArrivalSound);
  }

  function togglePause() {
    if (gameState === GAME_STATE.PLAYING) {
      gameState = GAME_STATE.PAUSED;
      stopCountdown();
      clearMovementInputs();
      pauseFogTransitions();
      trainingPanel.classList.add("is-paused");
      hud.classList.add("is-paused");
      pauseAudio();
      setCaliperControlsEnabled(false);
      pauseButton.textContent = "Resume";
      touchControls.hidden = true;
      setGameStatus("Mission Paused");
      return;
    }

    if (gameState === GAME_STATE.PAUSED) {
      gameState = GAME_STATE.PLAYING;
      trainingPanel.classList.remove("is-paused");
      hud.classList.remove("is-paused");
      resumeFogTransitions();
      pauseButton.textContent = "Pause";
      setCaliperControlsEnabled(true);
      touchControls.hidden = false;
      setGameStatus("Mission in Progress");
      startCountdown();
      activateAudio();
    }
  }

  function pauseFogTransitions() {
    if (currentLevel !== 3 && currentLevel !== 4 && currentLevel !== 5) {
      return;
    }

    pausedLevelThreeTransitions = [
      ...fogIndicator.getAnimations(),
      ...fogMeterFill.getAnimations(),
      ...levelProgressBar.getAnimations(),
    ].filter((animation) => animation.playState === "running");
    for (const animation of pausedLevelThreeTransitions) {
      animation.pause();
    }
  }

  function resumeFogTransitions() {
    for (const animation of pausedLevelThreeTransitions) {
      if (animation.playState === "paused") {
        animation.play();
      }
    }
    pausedLevelThreeTransitions = [];
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    updateSoundToggle();
    if (soundEnabled) {
      activateAudio();
    } else {
      pauseAudio();
    }
  }

  function animate(timestamp) {
    const deltaTime =
      previousAnimationTime === null
        ? 0
        : Math.min((timestamp - previousAnimationTime) / 1000, 0.05);
    previousAnimationTime = timestamp;
    updatePlayer(deltaTime);
    if (gameState !== GAME_STATE.PAUSED) {
      animationTime += deltaTime;
    }
    drawScene(animationTime);
    window.requestAnimationFrame(animate);
  }

  function restartGame() {
    if (
      currentLevel !== 5 ||
      gameState !== GAME_STATE.LEVEL_COMPLETE ||
      !levelFiveCompleted ||
      restartPending
    ) {
      return;
    }

    restartPending = true;
    continueButton.disabled = true;
    continueButton.textContent = "Restarting…";
    window.location.reload();
  }

  for (const button of movementButtons) {
    bindMovementButton(button);
  }
  window.addEventListener("keydown", handleMovementKeyDown);
  window.addEventListener("keyup", handleMovementKeyUp);
  window.addEventListener("blur", clearMovementInputs);
  jawDecreaseButton.addEventListener("click", () => adjustJaws(-1));
  jawIncreaseButton.addEventListener("click", () => adjustJaws(1));
  submitMeasurementButton.addEventListener("click", submitMeasurement);
  startButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", togglePause);
  soundToggleButton.addEventListener("click", toggleSound);
  polarityTray.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest(".polarity-block-button");
    if (button instanceof HTMLButtonElement) {
      selectPolarityBlock(button.dataset.blockId);
    }
  });
  pairBlocksButton.addEventListener("click", pairSelectedPolarityBlocks);
  bridgeVisual.addEventListener("animationend", finishPolarityBridge);
  beginLevelThreeButton.addEventListener("click", startLevelThree);
  beginLevelFourButton.addEventListener("click", startLevelFour);
  beginLevelFiveButton.addEventListener("click", startLevelFive);
  continueButton.addEventListener("click", () => {
    if (gameState !== GAME_STATE.LEVEL_COMPLETE) {
      return;
    }

    if (currentLevel === 1) {
      startLevelTwo();
      return;
    }

    if (currentLevel === 2) {
      showLevelThreeIntro();
      return;
    }

    if (currentLevel === 3) {
      showLevelFourIntro();
      return;
    }

    if (currentLevel === 4) {
      showLevelFiveIntro();
      return;
    }

    if (currentLevel === 5) {
      restartGame();
    }
  });

  levelValue.textContent = `Level ${currentLevel} / 5`;
  renderScore();
  renderTimer();
  updateLives(playerLives);
  updateLevelProgress(levelProgressPercent);
  updateSoundToggle();
  renderTrainingReadouts();
  setGameStatus("Welcome, Lighthouse Explorer!");

  window.requestAnimationFrame(animate);
  loadingTimer = window.setInterval(updateLoadingProgress, 60);
})();