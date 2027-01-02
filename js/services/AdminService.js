import { StorageManager, STORAGE_KEYS } from "../core/StorageManager.js";
import { isValidEmail, VALID_ROLES } from "../core/validators.js";

class AdminService {

    // Get all users
    getAllUsers() {
        return StorageManager.getAll(STORAGE_KEYS.USERS);
    }

    // Get user by ID
    getUserById(userId) {
        return StorageManager.getById(STORAGE_KEYS.USERS,userId);

    }

    // Create new user
    createUser(userData) {
        const users=this.getAllUsers();

        if(!userData.fullName || !userData.fullName.trim()){
            throw new Error("Full name is required");
        }

        if(!isValidEmail(userData.email)){
            throw new Error("Please enter a valid email");
        }

        if(!VALID_ROLES.includes(userData.role)){
            throw new Error("Invalid user role");
        }

        const emailExists=users.some(user=>user.email.toLowerCase()===userData.email.toLowerCase());

        if(emailExists){
            throw new Error("This email already registered");
        }

        const newUser={
            id: crypto.randomUUID(),
            fullName:userData.fullName.trim(),
            email:userData.email.trim().toLowerCase(),
            password:"0000",
            role:userData.role,
            isActive:userData.isActive,
            phone:null,
            imageUrl:null,
            contact:null
        }
        return StorageManager.add(STORAGE_KEYS.USERS,newUser)

        

    }

    // Update existing user
    updateUser(userId, updatedData) {
        const users=this.getAllUsers();

        const user=users.find(user=>user.id===userId);

        if(!user){
            throw new Error("User not found");
        }
        if(!updatedData.fullName || !updatedData.fullName.trim()){
            throw new Error("Full name is required");
        }
        if(!isValidEmail(updatedData.email)){
            throw new Error("Please enter a valid email");
        }
        if(!VALID_ROLES.includes(updatedData.role)){
            throw new Error("Invlaid user role");
        }

        const emailExists=users.some(user=>user.id!==userId && user.email.toLowerCase()===updatedData.email.trim().toLowerCase());
        if(emailExists){
            throw new Error("This email is already registered");
        }

        return StorageManager.updateById(STORAGE_KEYS.USERS,userId,{
            fullName:updatedData.fullName.trim(),
            email:updatedData.email.trim().toLowerCase(),
            role:updatedData.role,
            isActive:updatedData.isActive
        })
    }

    hasAcademicRecords(userId){
        const enrollments=StorageManager.getAll("enrollments")||[];
        const progress=StorageManager.getAll("progress")||[];
        const submissions=StorageManager.getAll("submissions")||[];
        const attempts=StorageManager.getAll("attempts")||[];
        const questions=StorageManager.getAll("questions")||[];
        const issues=StorageManager.getAll("issues")||[];
        const courses=StorageManager.getAll("courses")||[];

        return(
            enrollments.some(record=>record.studentId===userId)||
            progress.some(record=>record.studentId===userId)||
            submissions.some(record=>record.studentId===userId)||
            attempts.some(record=>record.studentId===userId)||
            questions.some(record=>record.studentId===userId||record.repliedBy===userId)||
            issues.some(record=>record.studentId===userId || record.taId===userId)||
            courses.some(record=>record.instructorId===userId || record.taIds?.includes(userId))

        );

    }

    // Delete or deactivate user
    deleteUser(userId) {
        const user=this.getUserById(userId);
        if(!user){
            throw new Error("User not found");
        }

        const hasRecords=this.hasAcademicRecords(userId);

        if(hasRecords){
            StorageManager.updateById(STORAGE_KEYS.USERS,userId,{isActive:false});
            return {
                type:"deactivated",
                message:"This user cannot be permanently deleted because they have academic records. The account has been deactivated instead"
            }
        }

        StorageManager.deleteById(STORAGE_KEYS.USERS,userId);

        return{
            type:"deleted",
            message:"User deleted successfully"
        }

    }

    // Activate or deactivate user
    toggleUserStatus(userId) {
        const user=this.getUserById(userId);
        if(!user){
            throw new Error("User not found");
        }

        return StorageManager.updateById(STORAGE_KEYS.USERS,userId,{isActive:!user.isActive});

    }
}
export default AdminService;