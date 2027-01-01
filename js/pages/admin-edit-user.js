import AdminService from "../services/AdminService.js";
const adminService=new AdminService();

const editUserForm=document.querySelector("#editUserForm");

const userName=document.querySelector("#user_name");
const userEmail=document.querySelector("#user_email");
const userRole=document.querySelector("#user_role");
const userStatus=document.querySelector("#user_status");

const formMessage=document.querySelector("#formMessage");


const params=new URLSearchParams(location.search);
const id=params.get("id");

function showMessage(message,type){
    formMessage.textContent=message;
    formMessage.className=`alert ${type}`;
    formMessage.hidden=false;
}

function loadUserData(){
    try{
        if(!id){
            throw new Error("User ID is missing");
        }
        const user=adminService.getUserById(id);

        if(!user){
            throw new Error("User not found");
        }
        userName.value=user.fullName;
        userEmail.value=user.email;
        userRole.value=user.role;
        userStatus.value=String(user.isActive);
    }catch(error){
        showMessage(error.message,"error");
        editUserForm.querySelector('button[type="submit"]').disabled=true;
    }

}

function handleEditUser(e){
     e.preventDefault();

    const updatedData={
        fullName:userName.value.trim(),
        email:userEmail.value.trim().toLowerCase(),
        role:userRole.value,
        isActive:userStatus.value==="true"
    }
    try{
        adminService.updateUser(id,updatedData);

        window.location.href = "./users.html?success=updated";
    }catch(error){
        showMessage(error.message,"error");
    }
}
loadUserData();
editUserForm.addEventListener("submit",handleEditUser);