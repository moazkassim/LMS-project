import AdminService from "../services/AdminService.js";

const adminService=new AdminService();

const createUserForm=document.querySelector("#createUserForm");

const userName=document.querySelector("#user_name");
const userEmail=document.querySelector("#user_email");
const userRole=document.querySelector("#user_role");
const userStatus=document.querySelector("#user_status");

const formMessage=document.querySelector("#formMessage");


function showMessage(message,type){
    formMessage.textContent=message;
    formMessage.className=`alert ${type}`;
    formMessage.hidden=false;

}


function handleCreateUser(e){
    e.preventDefault();

    const userData={
        fullName:userName.value.trim(),
        email:userEmail.value.trim().toLowerCase(),
        role:userRole.value,
        isActive:userStatus.value==="true"
    }

    if(!userData.fullName || !userData.email || !userData.role || userStatus.value==""){
        showMessage("Please fill in all fields. ","error");
        return;
    }

    try{
        adminService.createUser(userData);
        showMessage("Form data collected successfully.","success");
        createUserForm.reset();
        window.location.href = "./users.html";

    }catch(error){
        showMessage(error.message,"error");
    }


    console.log(userData);
}

createUserForm.addEventListener("submit",handleCreateUser);