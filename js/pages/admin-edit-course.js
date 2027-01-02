import CourseService from "../services/CourseService.js";
import Guard from "../core/Guard.js";

const currentCourse=Guard.requireRole("admin");

if(currentCourse){
    const courseService=new CourseService();
    const form = document.querySelector("#editCourseForm");
    const formMessage = document.querySelector("#formMessage");

    const categorySelect = document.querySelector("#category");
    const instructorSelect = document.querySelector("#instructor");
    const assistantSelect = document.querySelector("#assistant");

    const publishLink = document.querySelector("#publishCourseLink");
    const unpublishLink = document.querySelector("#unpublishCourseLink");

    const params=new URLSearchParams(location.search);
    const courseId=params.get("id");

    function showMessage(message, type = "error") {
        formMessage.textContent = message;
        formMessage.hidden = false;
        formMessage.className = type;
    }

    function loadCategories(){
        const categories=courseService.getCateogories();

        categories.forEach(category=>{
            const option=document.createElement("option");
            option.value=category.id;
            option.textContent=category.name;

            categorySelect.appendChild(option);
        })
    }

    function loadInstructors(){
        const instructors=courseService.getInstructors();

        instructors.forEach(instructor=>{
            const option=document.createElement("option");
            option.value=instructor.id;
            option.textContent=instructor.fullName;

            instructorSelect.appendChild(option);
        })
    }

    function loadTeachingAssistants() {
        const assistants=courseService.getTeachingAssistants();

        assistants.forEach(assistant=>{
            const option=document.createElement("option");
            option.value=assistant.id;
            option.textContent=assistant.fullName;

            assistantSelect.appendChild(option);
        })
    }

    function loadCourseData(){
        const course=courseService.getCourseById(courseId);
        if(!course){
            showMessage("Course not found");
            form.hidden=true;
            return;
        }
        form.elements.title.value = course.title;
        form.elements.categoryId.value = course.categoryId;
        form.elements.description.value = course.description || "";
        form.elements.instructorId.value = course.instructorId || "";
        form.elements.capacity.value = course.capacity;
        form.elements.image.value = course.image || "";
        form.elements.startDate.value = course.startDate;
        form.elements.endDate.value = course.endDate;
        form.elements.taCanGrade.value = String(course.taCanGrade);

        Array.from(assistantSelect.options).forEach(option => {
            option.selected = (course.taIds || []).includes(option.value);
        });

        
    }

    form.addEventListener("submit",(e)=>{
        e.preventDefault();

        try{
            const formData=new FormData(form);

            const courseData={
                title: formData.get("title"),
                categoryId: formData.get("categoryId"),
                description: formData.get("description"),
                instructorId: formData.get("instructorId"),
                taIds: formData.getAll("taIds"),
                capacity: Number(formData.get("capacity")),
                image: formData.get("image"),
                startDate: formData.get("startDate"),
                endDate: formData.get("endDate"),
                taCanGrade: formData.get("taCanGrade") === "true"
            }

            courseService.updateCourse(courseId,courseData);
            window.location.href="./courses.html?success=updated"
        }catch(error){
            showMessage(error.message);
        }
    })

    if(!courseId){
        showMessage("course Id is missing");
        form.hidden=true;
    }else{
        loadCategories();
        loadInstructors();
        loadTeachingAssistants();
        loadCourseData();
    }


}