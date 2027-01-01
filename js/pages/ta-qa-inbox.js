// Owner: Amiirahesham | Issue: Course Q&A
// Temporary sample data — replace with your Q&A service / StorageManager + TA role check.
const QUESTIONS = [
    {
        id: "1",
        title: "How do I choose a primary action?",
        student: "Maya Chen",
        lesson: "Visual hierarchy",
        course: "Design Foundations",
        isNew: true,
    },
    {
        id: "2",
        title: "Can we use an interview script template?",
        student: "Avery Morgan",
        lesson: "Research studio",
        course: "User Research Studio",
        isNew: false,
    },
];

const inboxView = document.getElementById("inbox-view");
const replyView = document.getElementById("reply-view");
const replySentAlert = document.getElementById("reply-sent-alert");
const questionsList = document.getElementById("questions-list");
const questionsEmpty = document.getElementById("questions-empty");
const questionTemplate = document.getElementById("question-item-template");

const questionTitle = document.getElementById("question-title");
const questionMeta = document.getElementById("question-meta");
const replyForm = document.getElementById("reply-form");
const replyError = document.getElementById("reply-error");
const replyText = document.getElementById("reply-text");
const backBtn = document.getElementById("back-btn");
const cancelBtn = document.getElementById("cancel-btn");

let activeQuestionId = null;

// Renders all student questions into the TA Q&A inbox list.
function renderInbox() {
    questionsList.replaceChildren();
    questionsEmpty.hidden = QUESTIONS.length > 0;

    for (const q of QUESTIONS) {
        const row = questionTemplate.content.cloneNode(true);
        const button = row.querySelector("button");
        const badge = row.querySelector('[data-field="badge"]');

        button.dataset.id = q.id;
        row.querySelector('[data-field="title"]').textContent = q.title;
        row.querySelector('[data-field="meta"]').textContent = `${q.student} · ${q.lesson}`;
        badge.hidden = !q.isNew;

        button.addEventListener("click", () => openReplyView(q));
        questionsList.appendChild(row);
    }
}

// Returns to the inbox list view and optionally shows the "reply sent" alert.
function showInbox(showSuccess) {
    activeQuestionId = null;
    replyView.hidden = true;
    inboxView.hidden = false;
    replySentAlert.hidden = !showSuccess;
    document.title = showSuccess ? "Reply sent | Bright Campus" : "Q&A inbox | Bright Campus";
}

// Opens the reply form populated with the selected student's question.
function openReplyView(question) {
    activeQuestionId = question.id;
    questionTitle.textContent = question.title;
    questionMeta.textContent = `${question.student} · ${question.course}`;
    replyText.value = "";
    replyError.hidden = true;
    replyError.textContent = "";

    inboxView.hidden = true;
    replyView.hidden = false;
    document.title = "Reply to question | Bright Campus";
}

replyText.addEventListener("input", () => {
    replyError.hidden = true;
    replyError.textContent = "";
});

replyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = replyText.value.trim();

    if (message.length === 0) {
        replyError.textContent = "Please write a reply before sending.";
        replyError.hidden = false;
        return;
    }

    // Save the reply for activeQuestionId through your service / StorageManager here.
    showInbox(true);
});

backBtn.addEventListener("click", () => showInbox(false));
cancelBtn.addEventListener("click", () => showInbox(false));

renderInbox();
showInbox(false);