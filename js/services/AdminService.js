import { StorageManager, STORAGE_KEYS } from "../core/StorageManager.js";
import { isValidEmail, VALID_ROLES } from "../core/validators.js";

class AdminService {

    // Get all users
    getAllUsers() {
        return StorageManager.getAll(STORAGE_KEYS.USERS);
    }

    // Get user by ID
    getUserById(userId) {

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

    }

    // Delete or deactivate user
    deleteUser(userId) {

    }

    // Activate or deactivate user
    toggleUserStatus(userId) {

    }
}
export default AdminService;