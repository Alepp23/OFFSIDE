// Match information and ball designs. Distances are approximate unless a
// penalty is involved. "Inside the box" avoids inventing an exact distance.
const footballs = [
  {
    year:"1982", name:"Tango España", image:"images/tango.png",
    intro:"The Tango España carried the familiar Tango design into the World Cup in Spain.",
    extra:" Its leather construction used rubber-sealed seams to reduce water absorption, marking a transition towards more weather-resistant match balls.",
    player:"Marco Tardelli", minute:"69'", scoreBefore:"ITA 1 : 0 FRG", score:"ITALY 2 — 0 WEST GERMANY",
    distance:"≈ 16.5 M · EDGE OF BOX", metres:16.5, side:-1, video:"Tv4SDyOBB9E",
    goalText:"Marco Tardelli's strike in the 1982 World Cup final."
  },
  {
    year:"1986", name:"Azteca", image:"images/azteca.png",
    intro:"The Azteca brought Mexican-inspired patterns to the 1986 World Cup.",
    extra:" It was the first fully synthetic World Cup match ball, designed to perform more consistently across different playing conditions.",
    player:"Jorge Burruchaga", minute:"84'", scoreBefore:"ARG 2 : 2 FRG", score:"ARGENTINA 3 — 2 WEST GERMANY",
    distance:"≈ 9–11 M", metres:10, side:-1, video:"f2_VbbIq6Hw",
    goalText:"Jorge Burruchaga's winning finish in the 1986 World Cup final."
  },
  {
    year:"1990", name:"Etrusco Unico", image:"images/etrusco.png",
    intro:"The Etrusco Unico took its name and lion motifs from ancient Etruscan art.",
    extra:" Used in Italy, it featured a water-resistant foam layer beneath its surface and continued the visual language of the Tango.",
    player:"Andreas Brehme", minute:"85'", scoreBefore:"FRG 0 : 0 ARG", score:"WEST GERMANY 1 — 0 ARGENTINA",
    distance:"11 M · PENALTY", metres:11, side:1, penalty:true, video:"hu1meVUoIKQ",
    goalText:"Andreas Brehme's penalty in the 1990 World Cup final."
  },
  {
    year:"1994", name:"Questra", image:"images/questra.png",
    intro:"The Questra's space-inspired graphics celebrated the United States' journey into space.",
    extra:" Its synthetic foam layer made the ball softer to touch, while its name was inspired by the quest for the stars.",
    player:"Dunga", minute:"SHOOTOUT", scoreBefore:"BRA 2 : 2 ITA · PENS", score:"BRAZIL 3 — 2 ITALY · PENS",
    distance:"11 M · PENALTY", metres:11, side:-1, penalty:true, video:"7kWv6RNzWmE",
    goalText:"Dunga's penalty in the 1994 final shootout."
  },
  {
    year:"1998", name:"Tricolore", image:"images/tricolore.png",
    intro:"The Tricolore introduced the colours of the French flag to the World Cup match ball.",
    extra:" The blue and red graphics made it the first multicoloured World Cup ball, while a foam layer helped make it soft and responsive.",
    player:"Emmanuel Petit", minute:"90+3'", scoreBefore:"FRA 2 : 0 BRA", score:"FRANCE 3 — 0 BRAZIL",
    distance:"INSIDE THE BOX", metres:13, side:1, video:"tmjFa9LB7Pg",
    goalText:"Emmanuel Petit's goal in the 1998 World Cup final."
  },
  {
    year:"2002", name:"Fevernova", image:"images/fevernova.png",
    intro:"The Fevernova broke away from the Tango design for the World Cup in Korea and Japan.",
    extra:" Gold, red and green graphics gave the ball a distinctive new look, while its foam layers were designed to improve accuracy and touch.",
    player:"Ronaldo", minute:"79'", scoreBefore:"BRA 1 : 0 GER", score:"BRAZIL 2 — 0 GERMANY",
    distance:"≈ 15.5 M", metres:15.5, side:-1, video:"O8dUhMGtUtw",
    goalText:"Ronaldo's second goal in the 2002 World Cup final."
  },
  {
    year:"2006", name:"+Teamgeist Berlin", image:"images/teamgeist.png",
    intro:"The +Teamgeist Berlin was the special gold version made for the 2006 World Cup final.",
    extra:" Its 14 thermally bonded panels reduced the number of seams. Teamgeist means 'team spirit' in German.",
    player:"Fabio Grosso", minute:"SHOOTOUT", scoreBefore:"ITA 4 : 3 FRA · PENS", score:"ITALY 5 — 3 FRANCE · PENS",
    distance:"11 M · PENALTY", metres:11, side:1, penalty:true, video:"Nlsm0RlC8zI",
    goalText:"Fabio Grosso's decisive penalty in the 2006 final shootout."
  },
  {
    year:"2010", name:"Jabulani", image:"images/jabulani.png",
    intro:"Features 11 different colours representing the 11 players on a team, the 11 official languages of South Africa, and its diverse communities.",
    extra:" Jabulani means 'to celebrate' in isiZulu. Its eight thermally bonded panels and textured surface were a change from traditional stitched footballs, although players also debated its unpredictable flight.",
    player:"Andrés Iniesta", minute:"116'", scoreBefore:"ESP 0 : 0 NED", score:"SPAIN 1 — 0 NETHERLANDS",
    distance:"≈ 6.4 M · JO'BULANI", metres:6.4, side:1, video:"3pCPQDxZzfY",
    goalText:"Andrés Iniesta's winning goal in the 2010 World Cup final."
  },
  {
    year:"2014", name:"Brazuca", image:"images/brazuca.png",
    intro:"A developmental successor to the Adidas Tango 12 series of balls, with the same bladder and carcass but a different surface structure.",
    extra:" Brazuca uses six identical thermally bonded panels and a colourful ribbon-like graphic inspired by Brazil. The ball underwent extensive testing to improve the consistency of its flight and touch.",
    player:"Mario Götze", minute:"113'", scoreBefore:"GER 0 : 0 ARG", score:"GERMANY 1 — 0 ARGENTINA",
    distance:"≈ 5.5 M · BRAZUCA FINAL RIO", metres:5.5, side:-1, video:"ffAYByv2pLc",
    goalText:"Mario Götze's winning volley in the 2014 World Cup final."
  },
  {
    year:"2018", name:"Telstar 18", image:"images/telstar18.png",
    intro:"The Telstar 18 pays homage to Adidas's first World Cup match ball, the Telstar, which was named after the Telstar communications satellite.",
    extra:" Its pixelated black-and-white graphics reinterpret the original 1970 design. Telstar 18 used six thermally bonded panels and featured an embedded NFC chip.",
    player:"Paul Pogba", minute:"59'", scoreBefore:"FRA 2 : 1 CRO", score:"FRANCE 3 — 1 CROATIA",
    distance:"EDGE OF BOX · REBOUND · TELSTAR MECHTA", metres:18, side:-1, video:"fJG1AB53JZM",
    goalText:"Paul Pogba's rebound finish in the 2018 World Cup final."
  },
  {
    year:"2022", name:"Al Rihla", image:"images/alrihla.png",
    intro:"Al Rihla was the official match ball of the 2022 World Cup in Qatar.",
    extra:" Its colours and patterns drew inspiration from Qatar's culture, architecture and flag. Al Hilm, a special variant, was used for the final.",
    player:"Lionel Messi", minute:"23'", scoreBefore:"ARG 0 : 0 FRA", score:"ARGENTINA 1 — 0 FRANCE",
    distance:"11 M · PENALTY · AL HILM", metres:11, side:1, penalty:true, video:"Mxkg3qLIPC8",
    goalText:"Lionel Messi's opening penalty in the 2022 World Cup final."
  },
  {
    year:"2026", name:"Trionda", image:"images/trionda.png",
    intro:"Trionda was the official match ball of the 2026 World Cup in Canada, Mexico and the United States.",
    extra:" Its flowing graphics celebrate the three host nations. Trionda Final was used for the final four matches.",
    player:"Ferran Torres", minute:"106'", scoreBefore:"ESP 0 : 0 ARG", score:"SPAIN 1 — 0 ARGENTINA",
    distance:"≈ 7.3 M · TRIONDA FINAL", metres:7.3, side:-1, video:"6HaHNYjngE",
    goalText:"Ferran Torres' winning goal in the 2026 World Cup final."
  }
];

const get = id => document.getElementById(id);
const app = get("app");
const archive = get("archive");
const menu = get("menu");
const rail = get("rail");
// These clips show footage from the corresponding tournament.
const tournamentVideos = {
  "1982":"100323619", "1986":"1004113318", "1990":"1065897386",
  "1994":"479251399", "1998":"88212201", "2002":"479251240",
  "2006":"43521166", "2010":"13301302", "2014":"479025282",
  "2018":"280352226", "2022":"782604490", "2026":"1224030115"
};
// Some broadcasts are 4:3 or square. Scale each player so its picture
// covers the screen instead of showing the player's empty side bars.
const tournamentVideoFits = {
  "1982":"four-three", "1986":"four-three", "1990":"four-three",
  "1994":"square", "1998":"four-three", "2002":"square",
  "2006":"four-three", "2010":"wide", "2014":"square",
  "2018":"letterbox", "2022":"wide", "2026":"wide"
};
// The original photos are preserved. These masks hide only their white borders.
const ballMasks = {
  "1982":"ellipse(44.9% 44.7% at 50% 50%)",
  "1986":"ellipse(49.3% 49% at 50.1% 50.5%)",
  "1990":"ellipse(44.7% 45.6% at 50% 50%)",
  "1994":"ellipse(48.9% 48.3% at 50.1% 49.6%)",
  "1998":"ellipse(49.5% 49.5% at 50% 50%)",
  "2002":"ellipse(48.6% 48.8% at 49.7% 50%)",
  "2006":"ellipse(44.8% 45.1% at 50.4% 50.4%)",
  "2022":"ellipse(45% 45% at 50% 50%)"
};
const progressKey = "offside-recreated-moments-v1";
function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressKey) || "[]");
    return Array.isArray(stored) ? stored.filter(year => footballs.some(ball => ball.year === year)) : [];
  } catch { return []; }
}
let completedYears = readProgress();
function markCompleted(year) {
  if (!completedYears.includes(year)) completedYears.push(year);
  try { localStorage.setItem(progressKey, JSON.stringify(completedYears)); } catch {}
}
function applyBallImage(image, ball) {
  image.src = ball.image;
  image.alt = ball.year + " " + ball.name + " World Cup football";
  image.style.clipPath = ballMasks[ball.year] || "none";
}
let currentBall = footballs.findIndex(ball => ball.year === "2010");
let showingMore = false;
let switchingBall = false;
let suppressRailClick = false;
let playingArchiveFilm = "";
const homeVideo = document.querySelector(".home-video iframe");
const homeVideoSource = homeVideo.getAttribute("src");

function stopArchiveVideo() {
  get("archiveVideo").removeAttribute("src");
  playingArchiveFilm = "";
}
function updateArchiveVideo() {
  if (!app.classList.contains("is-archive") || app.classList.contains("is-playing")) return;
  const film = tournamentVideos[footballs[currentBall].year];
  if (film === playingArchiveFilm) return;
  playingArchiveFilm = film;
  const video = get("archiveVideo");
  video.title = footballs[currentBall].year + " World Cup footage";
  video.dataset.fit = tournamentVideoFits[footballs[currentBall].year];
  video.src = "https://player.vimeo.com/video/" + film + "?background=1&autoplay=1&muted=1&loop=1&dnt=1";
}
function updateTutorialBall() {
  const ball = footballs[currentBall];
  get("gameTopLabel").textContent = ball.year + " / " + ball.name.toUpperCase();
  get("tutorialBallName").textContent = ball.year + " / " + ball.name.toUpperCase();
  applyBallImage(get("tutorialBallImage"), ball);
  get("gameProgress").textContent = completedYears.length + " / " + footballs.length + " MOMENTS RECREATED";
}

// Build the rail from the same list used by the challenge.
footballs.forEach((ball, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ball-slot";
  button.setAttribute("aria-label", "View " + ball.name + ", " + ball.year);
  const image = document.createElement("img");
  applyBallImage(image, ball);
  image.draggable = false;
  button.appendChild(image);
  button.addEventListener("click", () => {
    if (suppressRailClick) return;
    if (index === currentBall) {
      showingMore = !showingMore;
      updateCarousel();
    } else if (index === (currentBall + 1) % footballs.length) changeBall(1);
    else if (index === (currentBall - 1 + footballs.length) % footballs.length) changeBall(-1);
  });
  rail.appendChild(button);
});
const ballButtons = document.querySelectorAll(".ball-slot");

function updateCarousel() {
  const ball = footballs[currentBall];
  get("year").textContent = ball.year;
  get("ballName").textContent = ball.name;
  get("copyIntro").textContent = ball.intro;
  get("copyExtra").textContent = showingMore ? ball.extra : "";
  get("more").textContent = showingMore ? " see less." : " see more.";
  get("more").setAttribute("aria-expanded", String(showingMore));
  get("archiveCount").textContent = String(currentBall + 1).padStart(2, "0") + " / " + footballs.length;
  archive.classList.toggle("expanded", showingMore);
  ballButtons.forEach((button, index) => {
    button.classList.remove("center", "before", "after", "far-before", "far-after");
    button.tabIndex = -1;
    let position = (index - currentBall + footballs.length) % footballs.length;
    if (position > footballs.length / 2) position -= footballs.length;
    if (position === 0) button.classList.add("center");
    else if (position === 1) button.classList.add("after");
    else if (position === -1) button.classList.add("before");
    else {
      button.classList.add(position < 0 ? "far-before" : "far-after");
      button.setAttribute("aria-hidden", "true");
      return;
    }
    button.setAttribute("aria-hidden", "false");
    button.tabIndex = 0;
  });
  updateArchiveVideo();
}
function showArchive() {
  app.classList.add("is-archive");
  archive.setAttribute("aria-hidden", "false");
  homeVideo.removeAttribute("src");
  updateArchiveVideo();
}
function showHome() {
  app.classList.remove("is-archive");
  archive.setAttribute("aria-hidden", "true");
  stopArchiveVideo();
  if (!homeVideo.getAttribute("src")) homeVideo.src = homeVideoSource;
  showingMore = false;
  updateCarousel();
}
function changeBall(direction) {
  if (switchingBall || !app.classList.contains("is-archive") || menu.classList.contains("open") || app.classList.contains("is-playing")) return;
  switchingBall = true;
  get("story").classList.add("is-changing");
  setTimeout(() => {
    currentBall = (currentBall + direction + footballs.length) % footballs.length;
    showingMore = false;
    updateCarousel();
    get("story").classList.remove("is-changing");
  }, 120);
  setTimeout(() => { switchingBall = false; }, 580);
}
get("explore").addEventListener("click", showArchive);
get("brandBtn").addEventListener("click", showHome);
get("more").addEventListener("click", () => { showingMore = !showingMore; updateCarousel(); });
get("archivePrev").addEventListener("click", () => changeBall(-1));
get("archiveNext").addEventListener("click", () => changeBall(1));
let lastScroll = 0;
archive.addEventListener("wheel", event => {
  event.preventDefault();
  if (Math.abs(event.deltaY) < 8 || Date.now() - lastScroll < 600) return;
  lastScroll = Date.now();
  changeBall(event.deltaY > 0 ? 1 : -1);
}, {passive:false});
let dragStart = null;
rail.addEventListener("pointerdown", event => { dragStart = event.clientX; });
window.addEventListener("pointerup", event => {
  if (dragStart === null) return;
  const distance = event.clientX - dragStart;
  dragStart = null;
  if (Math.abs(distance) > 55) {
    suppressRailClick = true;
    changeBall(distance < 0 ? 1 : -1);
    setTimeout(() => { suppressRailClick = false; }, 120);
  }
});
rail.addEventListener("dragstart", event => event.preventDefault());

function openMenu() { menu.classList.add("open"); menu.classList.remove("show-about"); menu.setAttribute("aria-hidden", "false"); }
function closeMenu() { menu.classList.remove("open", "show-about"); menu.setAttribute("aria-hidden", "true"); }
document.querySelectorAll("[data-menu]").forEach(button => button.addEventListener("click", openMenu));
get("closeMenu").addEventListener("click", () => menu.classList.contains("show-about") ? menu.classList.remove("show-about") : closeMenu());
document.querySelectorAll("[data-nav]").forEach(button => button.addEventListener("click", () => {
  if (button.dataset.nav === "about") { menu.classList.add("show-about"); return; }
  closeMenu();
  if (button.dataset.nav === "home") showHome();
  if (button.dataset.nav === "archive") showArchive();
  if (button.dataset.nav === "game") openGame();
}));

const levels = {
  easy:   {seconds:10, defenderSpeed:0.75, defenderWidth:3.0, keeperDelay:0.38, keeperSpeed:1.0, keeperReach:0.030},
  medium: {seconds:7, defenderSpeed:1.3, defenderWidth:3.7, keeperDelay:0.23, keeperSpeed:1.8, keeperReach:0.035},
  hard:   {seconds:4.5, defenderSpeed:2, defenderWidth:4.3, keeperDelay:0.12, keeperSpeed:2.3, keeperReach:0.040}
};
let gameState = "closed";
let level = levels.medium;
let frame = 0, resultTimer = 0, startTime = 0, lastFrame = 0;
let charging = false, powerStart = 0, power = 0, aim = 0;
let flying = false, flightStart = 0, flightDuration = 0;
let keeperX = 50, defenderX = 50, intercepted = false, goalWidth = 44;
let fieldDrag = null;
let hiddenAt = null;

function showPart(part) {
  get("gameTutorial").hidden = part !== "tutorial";
  get("gamePlay").hidden = part !== "play";
  get("gameResult").hidden = part !== "result";
}
function stopAnimations() {
  cancelAnimationFrame(frame);
  clearTimeout(resultTimer);
  charging = false;
  flying = false;
}
function stopVideos() {
  get("commentaryPlayer").hidden = true;
  get("commentaryToggle").setAttribute("aria-expanded", "false");
}
function openGame() {
  stopAnimations();
  stopVideos();
  stopArchiveVideo();
  homeVideo.removeAttribute("src");
  gameState = "tutorial";
  updateTutorialBall();
  app.classList.add("is-playing");
  get("gameScreen").classList.add("active");
  get("gameScreen").setAttribute("aria-hidden", "false");
  showPart("tutorial");
}
function closeGame() {
  stopAnimations(); stopVideos();
  gameState = "closed";
  get("gameScreen").classList.remove("active");
  app.classList.remove("is-playing");
  get("gameScreen").setAttribute("aria-hidden", "true");
  updateCarousel();
  if (!app.classList.contains("is-archive") && !homeVideo.getAttribute("src")) homeVideo.src = homeVideoSource;
}
function chooseTutorialBall(direction) {
  if (gameState !== "tutorial") return;
  currentBall = (currentBall + direction + footballs.length) % footballs.length;
  showingMore = false;
  updateTutorialBall();
  updateCarousel();
}
get("testBall").addEventListener("click", openGame);
get("gameBack").addEventListener("click", closeGame);
get("gameHelp").addEventListener("click", () => { stopAnimations(); stopVideos(); gameState = "tutorial"; updateTutorialBall(); showPart("tutorial"); });
get("tutorialBallPrev").addEventListener("click", () => chooseTutorialBall(-1));
get("tutorialBallNext").addEventListener("click", () => chooseTutorialBall(1));
get("tutorialStart").addEventListener("click", startChallenge);

function startChallenge() {
  stopAnimations(); stopVideos();
  gameState = "play";
  hiddenAt = null;
  level = levels[document.querySelector('input[name="difficulty"]:checked').value];
  const ball = footballs[currentBall];
  // A closer shooting position makes the goal look larger.
  goalWidth = Math.max(42, Math.min(72, 32 + 240 / ball.metres));
  get("goalFrame").style.width = goalWidth + "%";
  get("goalFrame").style.left = (50 - goalWidth / 2) + "%";
  power = 0; aim = ball.side * 0.58; keeperX = 50; defenderX = 50; intercepted = false;
  startTime = performance.now(); lastFrame = startTime;
  get("gameChallengeYear").textContent = ball.year + " · WORLD CUP FINAL · " + ball.minute;
  get("gameChallengeName").textContent = "RECREATE " + ball.player.toUpperCase() + "'S MOMENT.";
  get("gameChallengeHint").textContent = ball.distance;
  get("fieldScore").textContent = ball.scoreBefore + " · " + ball.minute;
  applyBallImage(get("gameOrbImage"), ball);
  get("gameOrb").style.left = "50%";
  get("gameOrb").style.top = "79%";
  get("gameOrb").style.transform = "translate(-50%, -50%)";
  get("keeper").style.left = "50%";
  get("keeper").style.transform = "translate(-50%, -50%)";
  get("defender").hidden = !!ball.penalty;
  get("defender").style.transition = "none";
  get("defender").style.top = "57%";
  get("goalFrame").classList.remove("is-goal");
  get("powerFill").style.width = "0%";
  get("powerValue").textContent = "0%";
  get("kickButton").disabled = false;
  get("kickButton").textContent = "HOLD TO KICK";
  get("aimTrajectory").style.opacity = "1";
  get("gameStatus").textContent = ball.penalty ? "AIM · HOLD · RELEASE" : "AIM AND SHOOT BEFORE THE DEFENDER ARRIVES.";
  updateAim();
  showPart("play");
  frame = requestAnimationFrame(updateGame);
}
function updateAim() {
  const target = 50 + aim * (goalWidth / 2 - 2);
  get("goalMarker").style.left = target + "%";
  const x = target * 8;
  get("aimTrajectory").setAttribute("d", "M400 379 Q" + (400 + (x - 400) * .35) + " 225 " + x + " 140");
}
function adjustAim(amount) {
  if (gameState !== "play") return;
  aim = Math.max(-1.1, Math.min(1.1, aim + amount));
  updateAim();
}
function startCharge(event) {
  if (gameState !== "play" || charging || flying || get("kickButton").disabled) return;
  if (event && event.cancelable) event.preventDefault();
  charging = true;
  powerStart = performance.now();
  get("kickButton").textContent = "RELEASE TO SHOOT";
}
function releaseShot(event) {
  if (!charging || gameState !== "play") return;
  if (event && event.cancelable) event.preventDefault();
  power = Math.round(Math.abs(Math.sin((performance.now() - powerStart) / 850)) * 100);
  get("powerFill").style.width = power + "%";
  get("powerValue").textContent = power + "%";
  charging = false;
  flying = true;
  flightStart = performance.now();
  flightDuration = Math.max(650, Math.min(1050, 500 + footballs[currentBall].metres * 27));
  get("kickButton").disabled = true;
  get("kickButton").textContent = "IN FLIGHT";
  get("aimTrajectory").style.opacity = "0";
  get("gameStatus").textContent = "← → TO CURVE";
}
function updateGame(now) {
  if (gameState !== "play") return;
  const ball = footballs[currentBall];
  const delta = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  const elapsed = (now - startTime) / 1000;
  if (charging) {
    power = Math.round(Math.abs(Math.sin((now - powerStart) / 850)) * 100);
    get("powerFill").style.width = power + "%";
    get("powerValue").textContent = power + "%";
  }
  if (!ball.penalty) {
    const remaining = Math.max(0, level.seconds - elapsed);
    get("fieldTimer").textContent = remaining.toFixed(1) + "s";
    defenderX = 50 + Math.sin(elapsed * level.defenderSpeed) * 6;
    get("defender").style.left = defenderX + "%";
    if (!flying && remaining <= 0) { finishShot("intercepted"); return; }
  } else {
    get("fieldTimer").textContent = "PENALTY";
  }
  if (flying) {
    const elapsedFlight = (now - flightStart) / 1000;
    const t = Math.min((now - flightStart) / flightDuration, 1);
    const x = 50 + aim * (goalWidth / 2 - 2) * (t * (1.35 - 0.35 * t));
    const y = 79 - 49 * t - 5 * Math.sin(t * Math.PI) * (power / 100);
    const scale = 1 - 0.63 * t;
    get("gameOrb").style.left = x + "%";
    get("gameOrb").style.top = y + "%";
    get("gameOrb").style.transform = "translate(-50%, -50%) scale(" + scale + ") rotate(" + (t * 360 * (aim < 0 ? -1 : 1)) + "deg)";

    // The defender can physically meet the ball's path while it crosses him.
    if (!ball.penalty && !intercepted && y < 59 && y > 48 && Math.abs(x - defenderX) < level.defenderWidth) {
      intercepted = true;
      finishShot("blocked"); return;
    }
    // The keeper reacts after a delay and moves toward the actual shot.
    if (elapsedFlight > level.keeperDelay) {
      const target = Math.max(50 - goalWidth / 2 + 2, Math.min(50 + goalWidth / 2 - 2, 50 + aim * (goalWidth / 2 - 2)));
      keeperX += (target - keeperX) * Math.min(1, delta * level.keeperSpeed / (flightDuration / 1000));
      get("keeper").style.left = keeperX + "%";
      const dive = Math.max(-55, Math.min(55, (keeperX - 50) * 5));
      get("keeper").style.transform = "translate(-50%, -50%) rotate(" + dive + "deg)";
    }
    if (t >= 1) {
      const targetX = 50 + aim * (goalWidth / 2 - 2);
      const edge = goalWidth / 2;
      if (power < 25) finishShot("weak");
      else if (power > 95) finishShot("high");
      else if (Math.abs(targetX - 50) > edge) finishShot("wide");
      else if (Math.abs(targetX - 50) > edge - 1.5) finishShot("post");
      else if (Math.abs(targetX - keeperX) < goalWidth * level.keeperReach) finishShot("saved");
      else finishShot("goal");
      return;
    }
  }
  frame = requestAnimationFrame(updateGame);
}
function finishShot(outcome) {
  stopAnimations();
  get("kickButton").disabled = true;
  const ball = footballs[currentBall];
  const messages = {
    intercepted:"THE DEFENDER INTERCEPTED THE BALL.",
    blocked:"THE DEFENDER BLOCKED YOUR SHOT.",
    weak:"NOT ENOUGH POWER.",
    high:"OVER THE CROSSBAR.",
    wide:"SHOT WIDE.",
    post:"OFF THE POST.",
    saved:"SAVED BY THE KEEPER.",
    goal:"GOAL!"
  };
  get("gameStatus").textContent = messages[outcome];
  if (outcome === "intercepted") {
    get("defender").style.transition = "left .55s ease, top .55s ease";
    get("defender").style.left = "50%";
    get("defender").style.top = "77%";
  }
  if (outcome === "goal") get("goalFrame").classList.add("is-goal");
  resultTimer = setTimeout(() => {
    if (gameState !== "play") return;
    gameState = "result";
    const goal = outcome === "goal";
    if (goal) markCompleted(ball.year);
    get("resultEyebrow").textContent = goal ? "GOAL / RECREATED" : "NO GOAL";
    get("resultHeadline").textContent = goal ? "CONGRATULATIONS." : "SO CLOSE.";
    get("resultDescription").textContent = goal ? ball.goalText : messages[outcome];
    get("resultScore").textContent = goal ? ball.score : ball.scoreBefore;
    const direction = Math.abs(aim) < .08 ? "CENTRE" : aim < 0 ? "LEFT" : "RIGHT";
    get("shotAnalysis").textContent = outcome === "intercepted" ? "TIME EXPIRED" : "POWER " + power + "% · AIM " + direction;
    get("resultNext").hidden = !goal;
    get("resultVideo").hidden = !goal;
    if (goal) {
      get("resultVideoLink").href = "https://www.youtube.com/watch?v=" + ball.video;
      const thumbnail = get("resultThumbnail");
      thumbnail.classList.remove("ball-fallback");
      thumbnail.onerror = () => {
        thumbnail.onerror = null;
        thumbnail.classList.add("ball-fallback");
        thumbnail.src = ball.image;
      };
      thumbnail.src = "https://i.ytimg.com/vi/" + ball.video + "/hqdefault.jpg";
    }
    showPart("result");
  }, 700);
}
const kickButton = get("kickButton");
kickButton.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  kickButton.setPointerCapture(event.pointerId);
  startCharge(event);
});
kickButton.addEventListener("pointerup", releaseShot);
kickButton.addEventListener("pointercancel", releaseShot);
get("aimLeft").addEventListener("click", () => adjustAim(-0.18));
get("aimRight").addEventListener("click", () => adjustAim(0.18));
get("gameField").addEventListener("pointerdown", event => { if (gameState === "play") fieldDrag = {x:event.clientX, aim}; });
window.addEventListener("pointermove", event => {
  if (!fieldDrag || gameState !== "play") return;
  aim = Math.max(-1.1, Math.min(1.1, fieldDrag.aim + (event.clientX - fieldDrag.x) / 150));
  updateAim();
});
window.addEventListener("pointerup", () => { fieldDrag = null; });
get("commentaryToggle").addEventListener("click", () => {
  const panel = get("commentaryPlayer");
  panel.hidden = !panel.hidden;
  get("commentaryToggle").setAttribute("aria-expanded", String(!panel.hidden));
  get("commentaryLink").href = "https://www.youtube.com/watch?v=" + footballs[currentBall].video;
});
get("commentaryClose").addEventListener("click", () => get("commentaryToggle").click());
get("resultAgain").addEventListener("click", startChallenge);
get("resultBack").addEventListener("click", closeGame);
get("resultNext").addEventListener("click", () => {
  currentBall = (currentBall + 1) % footballs.length;
  showingMore = false; updateCarousel();
  updateTutorialBall();
  startChallenge();
});
window.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (gameState !== "closed") closeGame();
    else if (menu.classList.contains("open")) closeMenu();
    else if (showingMore) { showingMore = false; updateCarousel(); }
    return;
  }
  if (gameState === "tutorial") {
    if (event.key === "ArrowRight") { event.preventDefault(); chooseTutorialBall(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); chooseTutorialBall(-1); }
    return;
  }
  if (gameState === "play") {
    if (event.code === "Space" && !event.repeat && (event.target === document.body || event.target === kickButton)) startCharge(event);
    if (event.key === "ArrowRight") { event.preventDefault(); adjustAim(0.15); }
    if (event.key === "ArrowLeft") { event.preventDefault(); adjustAim(-0.15); }
  } else if (app.classList.contains("is-archive") && !menu.classList.contains("open") && gameState === "closed") {
    if (event.key === "ArrowRight") changeBall(1);
    if (event.key === "ArrowLeft") changeBall(-1);
  }
});
window.addEventListener("keyup", event => { if (event.code === "Space" && charging) releaseShot(event); });
// Opening a real match clip in another tab should not consume the shot clock.
document.addEventListener("visibilitychange", () => {
  if (gameState !== "play") return;
  if (document.hidden) hiddenAt = performance.now();
  else if (hiddenAt !== null) {
    const pause = performance.now() - hiddenAt;
    startTime += pause;
    if (charging) powerStart += pause;
    if (flying) flightStart += pause;
    lastFrame = performance.now();
    hiddenAt = null;
  }
});
updateCarousel();
