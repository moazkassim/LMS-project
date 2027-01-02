import CourseService from "../services/CourseService.js";
import Guard from "../core/Guard.js";
const currentUser = Guard.requireRole("admin");

if(currentUser){
    const courseService=new CourseService();
    const createCourseForm =document.querySelector("#createCourseForm");
    const categorySelect =document.querySelector("#category");
    const instructorSelect = document.querySelector("#instructor");
    const assistantSelect = document.querySelector("#assistant");
    const formMessage = document.querySelector("#formMessage");

    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `alert ${type}`;
        formMessage.hidden = false;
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
    function initializeForm() {
        loadCategories();
        loadInstructors();
        loadTeachingAssistants();
    }

    createCourseForm.addEventListener("submit",function(e){
        e.preventDefault();

        try{
            const formData=new FormData(createCourseForm);

            const courseData={
                title:formData.get("title"),
                description:formData.get("description"),
                categoryId:formData.get("categoryId"),
                instructorId: formData.get("instructorId"),
                taIds: formData.getAll("taIds"),
                taCanGrade: formData.get("taCanGrade") === "true",
                capacity: formData.get("capacity"),
                startDate: formData.get("startDate"),
                endDate: formData.get("endDate"),
                image: formData.get("image")?.trim() || null

            }
            courseService.createCourse(courseData);
            
            window.location.href = "./courses.html?success=created";


        }catch(error){
            showMessage(error.message, "error");
        }
    })
    initializeForm();

}