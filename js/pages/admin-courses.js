import CourseService from "../services/CourseService.js";
import Guard from "../core/Guard.js";

const currentUser = Guard.requireRole("admin");

if (currentUser) {

    const courseService = new CourseService();

    const courseTable = document.querySelector("#courseTable");
    const courseSearch = document.querySelector("#courseSearch");
    const courseFilter = document.querySelector("#courseFilter");
    const courseSort = document.querySelector("#courseSort");

    const filterBtn = document.querySelector("#filterBtn");
    const sortBtn = document.querySelector("#sortBtn");

    const coursesCount = document.querySelector("#coursesCount");
    const currentPage = document.querySelector("#currentPage");

    const prevBtn = document.querySelector("#prevBtn");
    const nextBtn = document.querySelector("#nextBtn");

    const successMessage = document.querySelector("#successMessage");

    const params = new URLSearchParams(location.search);

    const messages = {
           created: "Course created successfully.",
            updated: "Course updated successfully.",
            deleted: "Course deleted successfully.",
            published: "Course published successfully.",
            unpublished: "Course unpublished successfully."
    };

    const successType = params.get("success");

    if (messages[successType]) {
        successMessage.textContent = messages[successType];
        successMessage.hidden = false;
        successMessage.style.marginBottom = "20px";

        setTimeout(() => {
            successMessage.hidden = true;
        }, 2000);

        window.history.replaceState({}, "", location.pathname);
    }

    
    const COURSES_PER_PAGE = 5;
    let currentPageNumber = 1;

    const courses = courseService.getAllCourses() || [];
    const instructors = courseService.getInstructors() || [];

    let filteredCourses = [...courses];

    function getInstructorName(instructorId) {

        const instructor = instructors.find(
            instructor => instructor.id === instructorId
        );

        return instructor ? instructor.fullName : "Not assigned";
    }

    function displayAllCourses(coursesRender) {

        courseTable.textContent = "";

        const totalPages = Math.ceil(
            coursesRender.length / COURSES_PER_PAGE
        );

        if (currentPageNumber > totalPages) {
            currentPageNumber = Math.max(1, totalPages);
        }

        const startIndex =
            (currentPageNumber - 1) * COURSES_PER_PAGE;

        const endIndex = startIndex + COURSES_PER_PAGE;

        const coursesToDisplay = coursesRender.slice(
            startIndex,
            endIndex
        );

        if (coursesToDisplay.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 5;
            cell.textContent = "No courses found.";

            row.appendChild(cell);
            courseTable.appendChild(row);
        }

        coursesToDisplay.forEach(course => {

            const row = document.createElement("tr");

            const courseName = document.createElement("td");
            courseName.textContent = course.title;

            const instructorName = document.createElement("td");
            instructorName.textContent = getInstructorName(course.instructorId);

            const capacity = document.createElement("td");
            capacity.textContent = course.capacity;

            const status = document.createElement("td");
            status.textContent = course.isPublished ? "Published" : "Draft";

            const actionsCell = document.createElement("td");

            const editLink = document.createElement("a");

            editLink.href = `./edit-course.html?id=${course.id}`;
            editLink.textContent = "Edit";
            editLink.className = "btn soft";

            actionsCell.appendChild(editLink);

            row.append(
                courseName,
                instructorName,
                capacity,
                status,
                actionsCell
            );

            courseTable.appendChild(row);
        });

        coursesCount.textContent =
            `Showing ${coursesToDisplay.length} of ${coursesRender.length} courses`;

        currentPage.textContent =
            `Page ${totalPages === 0 ? 0 : currentPageNumber} of ${totalPages}`;

        prevBtn.disabled = currentPageNumber === 1;

        nextBtn.disabled =
            currentPageNumber === totalPages || totalPages === 0;
    }

    function applyFilters() {

        const searchValue = courseSearch.value.trim().toLowerCase();

        const result = courses.filter(course => {

            const matchSearch = course.title
                .toLowerCase()
                .includes(searchValue);

            const matchStatus =
                courseFilter.value === "all" ||
                (courseFilter.value === "published" && course.isPublished === true) ||
                (courseFilter.value === "draft" && course.isPublished === false);

            return matchSearch && matchStatus;
        });

        result.sort((a, b) => {

            switch (courseSort.value) {

                case "name-asc":
                    return a.title.localeCompare(b.title);

                case "name-desc":
                    return b.title.localeCompare(a.title);

                case "capacity-high":
                    return Number(b.capacity) - Number(a.capacity);

                case "capacity-low":
                    return Number(a.capacity) - Number(b.capacity);

                default:
                    return 0;
            }
        });

        currentPageNumber = 1;

        filteredCourses = result;

        displayAllCourses(filteredCourses);
    }

    function initCourses() {

        displayAllCourses(courses);

        courseSearch.addEventListener("input", applyFilters);

        filterBtn.addEventListener("click", () => {
            courseFilter.hidden = !courseFilter.hidden;
        });

        sortBtn.addEventListener("click", () => {
            courseSort.hidden = !courseSort.hidden;
        });

        courseFilter.addEventListener("change", applyFilters);

        courseSort.addEventListener("change", applyFilters);

        prevBtn.addEventListener("click", () => {

            if (currentPageNumber > 1) {
                currentPageNumber--;
                displayAllCourses(filteredCourses);
            }
        });

        nextBtn.addEventListener("click", () => {

            const totalPages = Math.ceil(
                filteredCourses.length / COURSES_PER_PAGE
            );

            if (currentPageNumber < totalPages) {
                currentPageNumber++;
                displayAllCourses(filteredCourses);
            }
        });
    }

    initCourses();
}
