import { StorageManager, STORAGE_KEYS } from "../core/StorageManager.js";

class CourseService{
    //Get All courses
    getAllCourses(){
        return StorageManager.getAll(STORAGE_KEYS.COURSES);
    }
    //Get course by ID
    getCourseById(courseId){
        return StorageManager.getById(STORAGE_KEYS.COURSES,courseId);
    }
    getCateogories(){
        return StorageManager.getAll(STORAGE_KEYS.CATEGORIES);
    }
    getInstructors(){
        return StorageManager.getAll(STORAGE_KEYS.USERS).filter(user=>user.role==="instructor" && user.isActive!==false);
    }

    getTeachingAssistants(){
        return StorageManager.getAll(STORAGE_KEYS.USERS).filter(user=>user.role==="ta" && user.isActive!==false);
    }
    // Create a new course
    createCourse(courseData){
        if(!courseData.title?.trim()){
            throw new Error("Course title is required");
        }

        if(!courseData.categoryId){
            throw new Error("Please select a category");
        }

        if(!courseData.instructorId){
            throw new Error("Please assign an instructor");
        }

        if(!courseData.startDate || !courseData.endDate || courseData.startDate>courseData.endDate){
            throw new Error("Please enter a valid date range");
        }

        const newCourse={
            id: crypto.randomUUID(),
            title:courseData.title.trim(),
            description:courseData.description?.trim()||"",
            categoryId:courseData.categoryId,
            instructorId:courseData.instructorId,
            taIds:Array.isArray(courseData.taIds)?courseData.taIds:[],
            taCanGrade:Boolean(courseData.taCanGrade),
            capacity:Number(courseData.capacity),
            startDate:courseData.startDate,
            endDate:courseData.endDate,
            image:courseData.image?.trim()||null,
            isPublished:false,
        }
        return StorageManager.add(STORAGE_KEYS.COURSES,newCourse);
    }

    updateCourse(courseId,courseData){
        const existingCourse=this.getCourseById(courseId);

        if(!existingCourse){
            throw new Error("course not found");
        }
        if(!courseData.title.trim()){
            throw new Error("Course title is required");
        }
        if(!courseData.categoryId){
            throw new Error("Please select a category");
        }
        if(!courseData.instructorId){
            throw new Error("Please asign an instructor");
        }
        if(!courseData.startDate || !courseData.endDate || courseData.startDate>courseData.endDate){
            throw new Error("Please enter a valid date range");
        }
        const updatedCourse={
            title:courseData.title.trim(),
            description:courseData.description?.trim()||"",
            categoryId:courseData.categoryId,
            instructorId:courseData.instructorId,
            taIds:Array.isArray(courseData.taIds)?courseData.taIds:[],
            taCanGrade:Boolean(courseData.taCanGrade),
            capacity:Number(courseData.capacity),
            startDate:courseData.startDate,
            endDate:courseData.endDate,
            image:courseData.image?.trim()||null,
        }
        return StorageManager.updateById(STORAGE_KEYS.COURSES,courseId,updatedCourse);
    }

}

export default CourseService