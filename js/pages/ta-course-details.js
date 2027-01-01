//  Owner: Amiirahesham | Issue: #33

// Temporary sample data — replace with your course service / StorageManager + TA role check.
const COURSES = [
    {
        id: "1",
        title: "Design Foundations",
        canProposeGrades: true,
        image: "../../assets/Course cover.svg",
        modules: [
            {
                id: "1",
                title: "Module 1 · Foundations",
                meta: "3 lessons · Read only",
                lesson: {
                    title: "Visual hierarchy",
                    meta: "Lesson 8 · 14 minutes · Leah Brooks",
                    description: "Explore how size, contrast and spacing guide the reader's eye.",
                    resourceTitle: "Visual hierarchy worksheet",
                    resourceMeta: "PDF · 6 pages",
                },
            },
            {
                id: "2",
                title: "Module 2 · Applied practice",
                meta: "4 lessons · Read only",
                lesson: {
                    title: "Grid systems",
                    meta: "Lesson 4 · 18 minutes · Leah Brooks",
                    description: "Build consistent column rhythm across desktop layouts.",
                    resourceTitle: "Grid practice sheet",
                    resourceMeta: "PDF · 4 pages",
                },
            },
            {
                id: "3",
                title: "Module 3 · Studio",
                meta: "2 lessons · Read only",
                lesson: {
                    title: "Design critique",
                    meta: "Lesson 2 · 12 minutes · Leah Brooks",
                    description: "Review peer layouts and give clear, actionable notes.",
                    resourceTitle: "Critique checklist",
                    resourceMeta: "PDF · 2 pages",
                },
            },
        ],
    },
    {
        id: "2",
        title: "User Research Studio",
        canProposeGrades: false,
        image: "../../assets/course-research.png",
        modules: [
            {
                id: "1",
                title: "Module 1 · Foundations",
                meta: "3 lessons · Read only",
                lesson: {
                    title: "Interview planning",
                    meta: "Lesson 3 · 16 minutes · Leah Brooks",
                    description: "Write neutral, open-ended questions for user sessions.",
                    resourceTitle: "Interview guide template",
                    resourceMeta: "PDF · 5 pages",
                },
            },
            {
                id: "2",
                title: "Module 2 · Applied practice",
                meta: "4 lessons · Read only",
                lesson: {
                    title: "Affinity mapping",
                    meta: "Lesson 5 · 15 minutes · Leah Brooks",
                    description: "Group session notes to uncover recurring user themes.",
                    resourceTitle: "Synthesis board guide",
                    resourceMeta: "PDF · 3 pages",
                },
            },
            {
                id: "3",
                title: "Module 3 · Studio",
                meta: "2 lessons · Read only",
                lesson: {
                    title: "Research readouts",
                    meta: "Lesson 2 · 11 minutes · Leah Brooks",
                    description: "Summarize findings clearly for product teams.",
                    resourceTitle: "Readout slides outline",
                    resourceMeta: "PDF · 4 pages",
                },
            },
        ],
    },
];

const courseView = document.getElementById("course-view");
const lessonView = document.getElementById("lesson-view");
const courseTitle = document.getElementById("course-title");
const permissionText = document.getElementById("permission-text");
const outlineList = document.getElementById("outline-list");
const moduleTemplate = document.getElementById("module-item-template");
const enrolledLink = document.getElementById("enrolled-link");
const reviewsLink = document.getElementById("reviews-link");

const lessonEyebrow = document.getElementById("lesson-eyebrow");
const lessonTitle = document.getElementById("lesson-title");
const lessonMeta = document.getElementById("lesson-meta");
const lessonArt = document.getElementById("lesson-art");
const lessonDescription = document.getElementById("lesson-description");
const resourceTitle = document.getElementById("resource-title");
const resourceMeta = document.getElementById("resource-meta");
const backToCourseBtn = document.getElementById("back-to-course-btn");

const params = new URLSearchParams(window.location.search);
const courseId = params.get("id") || "1";
const currentCourse = COURSES.find((course) => course.id === courseId) || COURSES[0];

// Displays the course overview section and hides the lesson detail section.
function showCourseView() {
    lessonView.hidden = true;
    courseView.hidden = false;
    document.title = `${currentCourse.title} | Bright Campus`;
}

// Fills and displays the read-only lesson detail view for the selected module.
function showLessonView(mod) {
    lessonEyebrow.textContent = `READ-ONLY COURSE / ${currentCourse.title.toUpperCase()}`;
    lessonTitle.textContent = mod.lesson.title;
    lessonMeta.textContent = mod.lesson.meta;
    lessonArt.src = currentCourse.image;
    lessonArt.alt = `${mod.lesson.title} lesson`;
    lessonDescription.textContent = mod.lesson.description;
    resourceTitle.textContent = mod.lesson.resourceTitle;
    resourceMeta.textContent = mod.lesson.resourceMeta;

    courseView.hidden = true;
    lessonView.hidden = false;
    document.title = "Read-only lesson | Bright Campus";
}

// Renders the selected course's title, TA permissions, links, and module outline.
function renderCourse() {
    courseTitle.textContent = currentCourse.title;
    permissionText.textContent = currentCourse.canProposeGrades
        ? "Proposed grades are enabled for this course."
        : "Grading permission is disabled for this course.";

    enrolledLink.href = `./students.html?courseId=${currentCourse.id}`;
    reviewsLink.href = `./reviews.html?courseId=${currentCourse.id}`;

    outlineList.replaceChildren();
    for (const mod of currentCourse.modules) {
        const row = moduleTemplate.content.cloneNode(true);
        const button = row.querySelector("button");

        row.querySelector('[data-field="title"]').textContent = mod.title;
        row.querySelector('[data-field="meta"]').textContent = mod.meta;
        button.addEventListener("click", () => showLessonView(mod));

        outlineList.appendChild(row);
    }

    showCourseView();
}

backToCourseBtn.addEventListener("click", showCourseView);
renderCourse();