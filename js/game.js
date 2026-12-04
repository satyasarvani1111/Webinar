/* MUSIC VERSE – THE MUSICAL KINGDOM
   Stage 1: Swara Gate | Stage 2: Raga Chamber */

const $ = id => document.getElementById(id);

const introScreen = $("introScreen");
const welcomeScreen = $("welcomeScreen");
const stageMapScreen = $("stageMapScreen");
const gameScreen = $("gameScreen");

const startButton = $("startButton");
const yesButton = $("yesButton");
const noButton = $("noButton");
const enterStageButton = $("enterStageButton");

const questionText = $("questionText");
const answerOptions = $("answerOptions");
const questionProgress = $("questionProgress");
const questionLabel = $("questionLabel");
const prince = document.querySelector(".prince-character");
const soldier = $("soldier");

const feedbackOverlay = $("feedbackOverlay");
const feedbackTitle = $("feedbackTitle");
const feedbackText = $("feedbackText");
const feedbackButton = $("feedbackButton");
const questionPanel = questionText.closest(".question-panel");

const stageEyebrow = $("stageEyebrow");
const stageTitle = $("stageTitle");
const stageDescription = $("stageDescription");
const stageNumber = $("stageNumber");

let currentStage = 1;
let currentQuestion = 0;
let answerLocked = true;
let moving = false;
let completedStages = new Set();
let unlockedStage = 1;
let princeMoveTimer = null;

const princePositions = ["10%", "37%", "64%"];
const guardianPositions = ["35%", "62%", "89%"];

const stages = {
    1: {
        eyebrow: "CHAMBER 01",
        title: "THE SWARA GATE",
        description: "Unlock the gate. Discover the seven swaras.",
        guardianLines: [
            "Halt, Prince! You cannot pass this gate just yet. First, answer my question!",
            "Stop right there, Prince! You have crossed one challenge. But can you answer this next one?",
            "One final challenge, Prince! Show me what you have learned before you proceed!"
        ],
        questions: [
            {
                question: "What is the correct order of the musical alphabets?",
                answers: ["A. Sa, Ri, Ga, Ma, Pa, Da, Ni", "B. Do, Re, Mi, Fa, Sol, La, Ti", "C. Ta, Ka, Di, Mi, Na, Pa, Sa"],
                correct: 0,
                explanation: "Excellent! Sa, Ri, Ga, Ma, Pa, Da and Ni are the seven basic swara names."
            },
            {
                question: "How many basic swara names are there in Indian classical music?",
                answers: ["A. Five", "B. Seven", "C. Twelve"],
                correct: 1,
                explanation: "Wonderful! There are seven basic swara names."
            },
            {
                question: "Which sequence is in the correct ascending order?",
                answers: ["A. Sa, Ri, Ga, Ma, Pa, Da, Ni", "B. Sa, Ga, Ri, Ma, Pa, Ni, Da", "C. Sa, Ri, Ma, Ga, Pa, Ni, Da"],
                correct: 0,
                explanation: "Amazing! You have identified the ascending swara sequence."
            }
        ],
        completionTitle: "SWARA GATE UNLOCKED!",
        completionMessage: "Fantastic! You have passed all three guardians. The prince has successfully crossed the Swara Gate!"
    },

    2: {
        eyebrow: "CHAMBER 02",
        title: "THE RAGA CHAMBER",
        description: "Discover melodies. Explore the magic of ragas.",
        guardianLines: [
            "Halt, Prince! A melody can create many feelings. Listen carefully before you choose!",
            "Well done so far! But do you know what forms the foundation of a raga?",
            "One last challenge! It is time to use your voice. Can you sing this melody?"
        ],
        questions: [
            {
                type: "audio-choice",
                question: "Listen to the Wheels on the Bus tune. What mood does this cheerful melody create?",
                instruction: "Listen carefully to the tune before choosing the mood you feel it expresses.",
                answers: ["A. Happy and cheerful", "B. Calm and sleepy", "C. Sad and thoughtful"],
                correct: 0,
                explanation: "Wonderful listening! This bright, lively tune creates a happy and cheerful mood."
            },
            {
                question: "What are the building blocks that help create a raga?",
                answers: ["A. Swaras", "B. Talas", "C. Musical instruments"],
                correct: 0,
                explanation: "That's right! Swaras are the building blocks used to create melodies and ragas."
            },
            {
                type: "sing-along",
                question: "Now it's your turn, Prince! Sing along with the Wheels on the Bus tune.",
                instruction: "Listen to the tune, follow your Carnatic notation, and sing along. When you have finished, tell the guardian you sang!",
                explanation: "Brilliant! You joined in and brought the melody to life. Keep practising with confidence!"
            }
        ],
        completionTitle: "RAGA CHAMBER COMPLETED!",
        completionMessage: "Wonderful! You explored musical moods, discovered how swaras build ragas, and sang along with a melody. The Raga Chamber is now complete!"
    }
};

function showScreen(screen) {
    [introScreen, welcomeScreen, stageMapScreen, gameScreen].forEach(item => item.hidden = true);
    screen.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

startButton.addEventListener("click", () => showScreen(welcomeScreen));

yesButton.addEventListener("click", () => {
    updateStageMap();
    showScreen(stageMapScreen);
});

noButton.addEventListener("click", () => {
    showFeedback("NO PROBLEM!", "That's alright! I'll be waiting here when you're ready.", "BACK TO KINGDOM", () => {
        closeFeedback();
        showScreen(introScreen);
    });
});

function updateStageMap() {
    for (let n = 1; n <= 5; n++) {
        const card = $(`stageCard${n}`);
        const status = $(`stageStatus${n}`);
        card.classList.remove("unlocked", "locked", "completed");

        if (completedStages.has(n)) {
            card.classList.add("completed");
            status.textContent = "COMPLETED";
        } else if (n === unlockedStage) {
            card.classList.add("unlocked");
            status.textContent = "UNLOCKED";
        } else {
            card.classList.add("locked");
            status.textContent = "LOCKED";
        }
    }

    const mapText = $("mapDialogue");

    if (unlockedStage === 1) {
        enterStageButton.disabled = false;
        enterStageButton.textContent = "ENTER THE SWARA GATE";
        mapText.textContent = "My musical journey begins here! I must pass through five challenging chambers. Each guardian will test my musical knowledge. Let's begin with the Swara Gate!";
    } else if (unlockedStage === 2 && !completedStages.has(2)) {
        enterStageButton.disabled = false;
        enterStageButton.textContent = "ENTER THE RAGA CHAMBER";
        mapText.textContent = "I have crossed the Swara Gate! Now I must enter the Raga Chamber. The guardians will test whether I can recognise musical moods, understand ragas and sing a melody. Come along!";
    } else {
        enterStageButton.disabled = true;
        enterStageButton.textContent = "NEXT CHAMBER COMING SOON";
        mapText.textContent = "Wonderful progress! The next chamber is being prepared. Your musical adventure will continue soon!";
    }
}

enterStageButton.addEventListener("click", () => {
    if (unlockedStage === 1) startStage(1);
    else if (unlockedStage === 2 && !completedStages.has(2)) startStage(2);
});

function startStage(stageNumberToStart) {
    currentStage = stageNumberToStart;
    currentQuestion = 0;
    answerLocked = true;
    moving = true;

    const config = stages[currentStage];
    gameScreen.classList.toggle("stage-two", currentStage === 2);

    stageEyebrow.textContent = config.eyebrow;
    stageTitle.textContent = config.title;
    stageDescription.textContent = config.description;
    stageNumber.textContent = `STAGE ${currentStage} OF 5`;

    showScreen(gameScreen);
    questionPanel.hidden = true;
    resetCharacters();

    requestAnimationFrame(() => requestAnimationFrame(() => {
        prince.style.transition = "";
        soldier.style.transition = "";
        prince.classList.add("walking");
        prince.style.left = princePositions[0];

        waitForPrince(() => {
            moving = false;
            showGuardianChallenge();
        });
    }));
}

function resetCharacters() {
    if (princeMoveTimer) clearTimeout(princeMoveTimer);
    princeMoveTimer = null;

    prince.classList.remove("walking", "idle");
    prince.style.transition = "none";
    prince.style.left = "-15%";

    soldier.classList.remove("disappeared", "clapping");
    soldier.style.transition = "none";
    soldier.style.left = guardianPositions[0];
    soldier.style.opacity = "1";
    soldier.style.visibility = "visible";
}

function waitForPrince(callback) {
    let finished = false;

    const complete = () => {
        if (finished) return;
        finished = true;
        prince.removeEventListener("transitionend", onEnd);
        if (princeMoveTimer) clearTimeout(princeMoveTimer);
        princeMoveTimer = null;
        prince.classList.remove("walking");
        prince.classList.add("idle");
        callback();
    };

    const onEnd = event => {
        if (event.propertyName === "left") complete();
    };

    prince.addEventListener("transitionend", onEnd);
    princeMoveTimer = setTimeout(complete, 4500);
}

function showGuardianChallenge() {
    answerLocked = true;
    questionPanel.hidden = true;

    const config = stages[currentStage];
    showFeedback("THE GUARDIAN CHALLENGES YOU!", config.guardianLines[currentQuestion], "I'M READY!", () => {
        closeFeedback();
        questionPanel.hidden = false;
        showQuestion();
    });
}

function showQuestion() {
    answerLocked = false;
    const q = stages[currentStage].questions[currentQuestion];

    questionText.textContent = q.question;
    questionProgress.textContent = `QUESTION ${currentQuestion + 1} OF ${stages[currentStage].questions.length}`;
    questionLabel.textContent = currentStage === 1 ? "THE GUARDIAN CHALLENGES YOU" : "THE RAGA GUARDIAN CHALLENGES YOU";
    answerOptions.innerHTML = "";

    if (q.type === "audio-choice") {
        renderAudio(q);
        renderChoices(q);
    } else if (q.type === "sing-along") {
        renderAudio(q);
        renderSingAlong();
    } else {
        renderChoices(q);
    }
}

function renderAudio(q) {
    const instruction = document.createElement("p");
    instruction.className = "activity-instructions";
    instruction.textContent = q.instruction;
    answerOptions.appendChild(instruction);

    const audio = document.createElement("audio");
    audio.className = "activity-audio";
    audio.controls = true;
    audio.preload = "none";

    const source = document.createElement("source");
    source.src = "assets/audio/wheels-on-the-bus.mp3";
    source.type = "audio/mpeg";
    audio.appendChild(source);

    const note = document.createElement("p");
    note.className = "audio-note";
    note.textContent = "To enable playback, add your Wheels on the Bus MP3 to assets/audio and name it wheels-on-the-bus.mp3.";

    audio.addEventListener("error", () => note.hidden = false);
    audio.addEventListener("canplay", () => note.hidden = true);

    answerOptions.appendChild(audio);
    answerOptions.appendChild(note);
}

function renderChoices(q) {
    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.textContent = answer;
        button.addEventListener("click", () => checkAnswer(index));
        answerOptions.appendChild(button);
    });
}

function renderSingAlong() {
    const button = document.createElement("button");
    button.className = "main-button activity-action";
    button.textContent = "I SANG ALONG!";
    button.addEventListener("click", checkSingAlong);
    answerOptions.appendChild(button);
}

function checkAnswer(selectedAnswer) {
    if (answerLocked || moving) return;
    const q = stages[currentStage].questions[currentQuestion];

    if (selectedAnswer === q.correct) {
        correctAnswer(q);
    } else {
        answerLocked = true;
        showFeedback("TRY AGAIN!", "Oops! That's not quite right. The guardian is still blocking your path. Think carefully and try once more!", "TRY AGAIN", () => {
            closeFeedback();
            answerLocked = false;
        });
    }
}

function checkSingAlong() {
    if (answerLocked || moving) return;
    correctAnswer(stages[currentStage].questions[currentQuestion]);
}

function correctAnswer(q) {
    answerLocked = true;
    answerOptions.querySelectorAll("button").forEach(button => button.disabled = true);
    soldier.classList.add("clapping");

    showFeedback("YOU ARE RIGHT!", q.explanation + " The guardian is impressed by your musical knowledge!", "CONTINUE", () => {
        closeFeedback();
        questionPanel.hidden = true;
        removeGuardian();
    });
}

function removeGuardian() {
    soldier.classList.remove("clapping");
    soldier.classList.add("disappeared");

    setTimeout(() => {
        soldier.style.visibility = "hidden";
        soldier.style.opacity = "0";

        if (currentQuestion < stages[currentStage].questions.length - 1) {
            advancePrince();
        } else {
            completeCurrentStage();
        }
    }, 600);
}

function advancePrince() {
    moving = true;
    currentQuestion++;

    soldier.style.visibility = "hidden";
    soldier.style.opacity = "0";

    prince.classList.remove("idle");
    prince.classList.add("walking");
    prince.style.left = princePositions[currentQuestion];

    waitForPrince(() => {
        moving = false;
        soldier.classList.remove("disappeared", "clapping");
        soldier.style.left = guardianPositions[currentQuestion];
        soldier.style.opacity = "1";
        soldier.style.visibility = "visible";
        showGuardianChallenge();
    });
}

function completeCurrentStage() {
    const config = stages[currentStage];

    questionProgress.textContent = "STAGE COMPLETED";
    questionText.textContent = config.completionTitle;
    answerOptions.innerHTML = `<p class="stage-complete-note">${config.completionMessage}</p>`;

    completedStages.add(currentStage);
    if (currentStage === 1) unlockedStage = 2;

    showFeedback(config.completionTitle, config.completionMessage, "RETURN TO CHAMBERS", () => {
        closeFeedback();
        updateStageMap();
        showScreen(stageMapScreen);
    });
}

function showFeedback(title, message, buttonLabel, callback) {
    feedbackTitle.textContent = title;
    feedbackText.textContent = message;
    feedbackButton.textContent = buttonLabel;

    feedbackTitle.style.color =
        title === "YOU ARE RIGHT!" ? "#a9df91" :
        title === "TRY AGAIN!" ? "#ff7770" : "#f3ce78";

    feedbackOverlay.hidden = false;
    feedbackButton.onclick = callback;
}

function closeFeedback() {
    feedbackOverlay.hidden = true;
}

updateStageMap();
