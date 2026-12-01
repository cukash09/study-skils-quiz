/*
  Gmail setup:
  1. Replace the value below with the Gmail address that should receive scores.
  2. FormSubmit will ask you to confirm that address the first time a score is sent.
  3. Keep this file beside index.html, styles.css, and the quiz website.
*/
const RECEIVER_EMAIL = "sacidahmed987@gmail.com";

const questions = [
  {
    chapter: "Chapter 1 · Attitudes",
    text: "What does the word “attitude” mean in the lesson?",
    options: ["A person’s state of mind or way of viewing something", "A person’s height above sea level", "A person’s natural talent", "A person’s daily timetable"],
    answer: 0
  },
  {
    chapter: "Chapter 1 · Attitudes",
    text: "What does PMA stand for?",
    options: ["Personal Memory Activity", "Positive Mental Attitude", "Planned Management Approach", "Practical Motivation Assessment"],
    answer: 1
  },
  {
    chapter: "Chapter 1 · Attitudes",
    text: "How does an optimistic student usually look at tasks?",
    options: ["As impossible", "As boring and routine", "Positively, with enthusiasm and motivation", "As something to avoid"],
    answer: 2
  },
  {
    chapter: "Chapter 1 · Attitudes",
    text: "In the lesson’s 100% activity, which word equals 100 when letters are numbered A=1, B=2, and so on?",
    options: ["Knowledge", "Hard work", "Attitude", "Success"],
    answer: 2
  },
  {
    chapter: "Chapter 1 · Attitudes",
    text: "What does improving your attitude require most importantly?",
    options: ["Luck", "Time, discipline, and commitment", "More free time", "Avoiding all change"],
    answer: 1
  },
  {
    chapter: "Chapter 1 · Attitudes",
    text: "Which is one of the five commandments of an achiever?",
    options: ["Never give up", "Wait for success to come", "Do the easiest task first", "Avoid new situations"],
    answer: 0
  },
  {
    chapter: "Chapter 1 · Attitudes",
    text: "According to the lesson, an achiever handles change by being…",
    options: ["Stubborn and comfortable", "Flexible and adaptable", "Indifferent and passive", "Pessimistic and cautious"],
    answer: 1
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "Why is time described as a unique resource?",
    options: ["It can be stored for later", "It can be switched off", "Wasted time cannot be accumulated, replaced, or recovered", "Everyone can buy more of it"],
    answer: 2
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "How much time does everyone have in one day?",
    options: ["12 hours", "18 hours", "24 hours", "36 hours"],
    answer: 2
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "What is the first step in managing your time effectively?",
    options: ["Buy a new calendar", "Analyze how you currently use your time", "Study all night", "Start with the easiest task"],
    answer: 1
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "After analyzing how you use your time, what should you do next?",
    options: ["Plan how to spend your time more effectively", "Ignore the results", "Cancel your activities", "Wait until exam week"],
    answer: 0
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "What does prioritizing activities mean?",
    options: ["Doing every task at once", "Choosing the most important tasks to handle first", "Choosing only enjoyable tasks", "Removing all tasks from a list"],
    answer: 1
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "Which two criteria help you set priorities?",
    options: ["Colour and size", "Judgment and timing", "Noise and location", "Age and speed"],
    answer: 1
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "Two assignments are due on Wednesday and Friday. Which one should usually come first?",
    options: ["The Friday assignment", "The Wednesday assignment", "Whichever is longer", "Neither one"],
    answer: 1
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "What is the main idea behind “study smart”?",
    options: ["Study for as many hours as possible", "Study effectively, not only for long hours", "Never take a break", "Memorize without understanding"],
    answer: 1
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "What is your “prime time” for studying?",
    options: ["The time you perform at your best", "The last hour before an exam", "The time your friends study", "Any time after midnight"],
    answer: 0
  },
  {
    chapter: "Chapter 2 · Time Management",
    text: "What can a weekly timetable help a student do?",
    options: ["Avoid every responsibility", "Track tasks and focus on study goals", "Replace all revision", "Study only one subject"],
    answer: 1
  },
  {
    chapter: "Chapter 3 · Learning Styles",
    text: "What are the three main learning styles in the lesson?",
    options: ["Reading, writing, and testing", "Visual, auditory, and kinesthetic", "Fast, slow, and average", "Morning, afternoon, and night"],
    answer: 1
  },
  {
    chapter: "Chapter 3 · Learning Styles",
    text: "Which activity best suits a visual learner?",
    options: ["Listening to a lecture without notes", "Using diagrams, charts, and detailed notes", "Learning only through physical movement", "Repeating sounds without seeing them"],
    answer: 1
  },
  {
    chapter: "Chapter 3 · Learning Styles",
    text: "How do auditory learners usually learn best?",
    options: ["By listening to spoken words and explanations", "By touching equipment", "By copying diagrams only", "By avoiding discussion"],
    answer: 0
  },
  {
    chapter: "Chapter 3 · Learning Styles",
    text: "What do kinesthetic learners prefer?",
    options: ["Moving, doing, or touching things", "Reading newspapers silently", "Listening to the radio only", "Memorizing names from a list"],
    answer: 0
  },
  {
    chapter: "Chapter 3 · Study Smart",
    text: "What study pattern is recommended within a two-hour study period?",
    options: ["One 120-minute session with no break", "Four 25-minute sessions with five-minute breaks", "Two 60-minute sessions with no break", "Ten-minute sessions with one-hour breaks"],
    answer: 1
  },
  {
    chapter: "Chapter 3 · Cramming",
    text: "What is cramming?",
    options: ["Reviewing a little every day", "Working intensively to absorb a lot of information in a short time", "Teaching someone else", "Making a weekly timetable"],
    answer: 1
  },
  {
    chapter: "Chapter 3 · Cramming",
    text: "Why can cramming make examination performance worse?",
    options: ["It always creates too much free time", "It can overload the brain, increase stress, and reduce long-term retention", "It makes revision too regular", "It improves sleep too much"],
    answer: 1
  },
  {
    chapter: "Chapter 3 · Revision",
    text: "According to the lesson, what may happen if you do not revise a new topic within the same day?",
    options: ["You may forget about 70% of what you learned", "You remember everything forever", "You learn the topic automatically", "You no longer need a timetable"],
    answer: 0
  }
];

const questionsContainer = document.getElementById("questionsContainer");
const quizForm = document.getElementById("quizForm");
const formMessage = document.getElementById("formMessage");
const resultsPanel = document.getElementById("resultsPanel");
const answeredCount = document.getElementById("answeredCount");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

function renderQuestions() {
  questionsContainer.innerHTML = questions.map((question, questionIndex) => `
    <fieldset class="question-card" data-question="${questionIndex}">
      <legend>
        <span class="question-topic">${question.chapter}</span><br />
        <span class="question-number">${String(questionIndex + 1).padStart(2, "0")}</span>
        <span class="question-text">${question.text}</span>
      </legend>
      <div class="options-grid">
        ${question.options.map((option, optionIndex) => `
          <label class="option-label">
            <input type="radio" name="question-${questionIndex}" value="${optionIndex}" />
            <span class="radio-circle" aria-hidden="true"></span>
            <span>${option}</span>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
}

function getSelections() {
  return questions.map((_, index) => {
    const selected = quizForm.querySelector(`input[name="question-${index}"]:checked`);
    return selected ? Number(selected.value) : null;
  });
}

function updateProgress() {
  const selections = getSelections();
  const answered = selections.filter((answer) => answer !== null).length;
  const percent = Math.round((answered / questions.length) * 100);
  answeredCount.textContent = answered;
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
}

function formatScoreMessage(score, unanswered) {
  if (score >= 22) return "Excellent work. You have a strong grasp of the study skills chapters.";
  if (score >= 18) return "Good work. Review the questions below to strengthen the areas you missed.";
  if (score >= 13) return "You are on the right track. A focused review of the chapters will help you improve.";
  return "Keep going. Use the review below, then try the quiz again after revising the lessons.";
}

function renderResults(selections) {
  const correct = selections.reduce((total, selection, index) => total + (selection === questions[index].answer ? 1 : 0), 0);
  const unanswered = selections.filter((answer) => answer === null).length;
  const incorrect = questions.length - correct - unanswered;
  const percentage = Math.round((correct / questions.length) * 100);

  document.getElementById("scoreValue").textContent = correct;
  document.getElementById("correctCount").textContent = correct;
  document.getElementById("incorrectCount").textContent = incorrect;
  document.getElementById("unansweredCount").textContent = unanswered;
  document.getElementById("percentageValue").textContent = `${percentage}%`;
  document.getElementById("resultMessage").innerHTML = `<strong>${formatScoreMessage(correct, unanswered)}</strong>${unanswered ? ` You left ${unanswered} question${unanswered === 1 ? "" : "s"} unanswered.` : ""}`;
  document.getElementById("scoreRing").style.background = `conic-gradient(var(--purple) ${percentage}%, #ececf6 ${percentage}%)`;

  document.getElementById("reviewList").innerHTML = questions.map((question, index) => {
    const selection = selections[index];
    const isCorrect = selection === question.answer;
    const answerText = selection === null ? "No answer selected" : question.options[selection];
    return `
      <div class="review-item ${isCorrect ? "correct" : "incorrect"}">
        <span class="review-icon">${isCorrect ? "✓" : "!"}</span>
        <div>
          <p class="review-question">${index + 1}. ${question.text}</p>
          <p class="review-answer">Your answer: <strong>${answerText}</strong>${isCorrect ? "" : ` · Correct answer: <strong>${question.options[question.answer]}</strong>`}</p>
        </div>
        <span class="review-result ${isCorrect ? "correct-text" : "incorrect-text"}">${isCorrect ? "Correct" : "Review"}</span>
      </div>
    `;
  }).join("");
  resultsPanel.hidden = false;
  resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  return { correct, incorrect, unanswered, percentage };
}

async function emailResults(result, selections) {
  if (RECEIVER_EMAIL.includes("YOUR_GMAIL_ADDRESS")) {
    return { configured: false, sent: false };
  }

  const studentName = document.getElementById("studentName").value.trim() || "Anonymous student";
  const studentEmail = document.getElementById("studentEmail").value.trim() || "Not provided";
  const answerSummary = questions.map((question, index) => {
    const answer = selections[index] === null ? "Unanswered" : question.options[selections[index]];
    const correctAnswer = question.options[question.answer];
    return `${index + 1}. ${answer}${selections[index] === question.answer ? " (correct)" : ` (correct answer: ${correctAnswer})`}`;
  }).join("\n");

  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECEIVER_EMAIL)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `Study Skills Quiz Score · ${studentName}`,
      _template: "table",
      student_name: studentName,
      student_email: studentEmail,
      score: `${result.correct}/${questions.length} (${result.percentage}%)`,
      correct: result.correct,
      incorrect: result.incorrect,
      unanswered: result.unanswered,
      answers: answerSummary
    })
  });
  if (!response.ok) throw new Error("Email service returned an error.");
  return { configured: true, sent: true };
}

quizForm.addEventListener("change", (event) => {
  if (event.target.matches("input[type=radio]")) {
    const card = event.target.closest(".question-card");
    card.classList.remove("is-unanswered");
    updateProgress();
  }
});

quizForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const selections = getSelections();
  const unansweredIndexes = selections.map((answer, index) => answer === null ? index : null).filter((index) => index !== null);
  document.querySelectorAll(".question-card").forEach((card) => card.classList.remove("is-unanswered"));

  if (unansweredIndexes.length) {
    unansweredIndexes.forEach((index) => document.querySelector(`[data-question="${index}"]`).classList.add("is-unanswered"));
    formMessage.className = "form-message error";
    formMessage.textContent = `Please answer all ${unansweredIndexes.length} remaining question${unansweredIndexes.length === 1 ? "" : "s"} before submitting.`;
    document.querySelector(`[data-question="${unansweredIndexes[0]}"]`).scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const result = renderResults(selections);
  formMessage.className = "form-message";
  formMessage.textContent = "Calculating your score…";
  try {
    const emailStatus = await emailResults(result, selections);
    formMessage.className = emailStatus.sent ? "form-message success" : "form-message";
    formMessage.textContent = emailStatus.sent
      ? "Score calculated and sent to the configured Gmail address."
      : "Score calculated. Add your Gmail address in script.js to email the result.";
  } catch (error) {
    formMessage.className = "form-message error";
    formMessage.textContent = "Score calculated, but the email could not be sent. Check your Gmail/FormSubmit setup.";
  }
});

document.getElementById("retakeButton").addEventListener("click", () => {
  quizForm.reset();
  resultsPanel.hidden = true;
  formMessage.className = "form-message";
  formMessage.textContent = "";
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuestions();
updateProgress();
