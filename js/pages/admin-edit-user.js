import { Guard } from "../core/Guard.js";

Guard.requireRole("admin");

import AdminService from "../services/AdminService.js";
const adminService=new AdminService();

const editUserForm=document.querySelector("#editUserForm");

const userName=document.querySelector("#user_name");
const userEmail=document.querySelector("#user_email");
const userRole=document.querySelector("#user_role");
const userStatus=document.querySelector("#user_status");

const formMessage=document.querySelector("#formMessage");

const activateUserBtn=document.querySelector("#activateUserBtn");
const deactivateUserBtn=document.querySelector("#deactivateUserBtn");
const deleteUserBtn=document.querySelector("#deleteUserBtn");


const params=new URLSearchParams(location.search);
const id=params.get("id");

function showMessage(message,type){
    formMessage.textContent=message;
    formMessage.className=`alert ${type}`;
    formMessage.hidden=false;
}


function handleDeleteUser(){
    const confirmed=confirm("Are you sure you want to delete this user");
    if(!confirmed) return;

    try{
        const result=adminService.deleteUser(id);
        if(result.type==="deactivated"){
            showMessage(result.message, "warning");

            setTimeout(() => {
                window.location.href = "./users.html?success=deactivated";
            }, 2500);
        }else{
             window.location.href ="./users.html?success=deleted";
        }

    }catch(error){
        showMessage(error.message,"error");
    }
}

function handleActivateUser(){
    try{
        const user=adminService.getUserById(id);
    if(!user) {
        throw new Error("User not found");
    }
    if(!user.isActive){
        adminService.toggleUserStatus(id);
    }

    window.location.href="./users.html?success=activated";
    }catch(error){
        showMessage(error.message,"error");
    }
}

function handleDeactivateUser(){
    try{
        const user=adminService.getUserById(id);
    if(!user) {
        throw new Error("User not found");
    }
    if(user.isActive){
        adminService.toggleUserStatus(id);
    }

    window.location.href="./users.html?success=deactivated";
    }catch(error){
        showMessage(error.message,"error");
    }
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

deleteUserBtn.addEventListener("click",handleDeleteUser);
activateUserBtn.addEventListener("click",handleActivateUser);
deactivateUserBtn.addEventListener("click",handleDeactivateUser);