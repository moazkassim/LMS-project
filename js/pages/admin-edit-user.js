const editUserForm=document.querySelector("#editUserForm");

const userName=document.querySelector("#user_name");
const userEmail=document.querySelector("#user_email");
const userRole=document.querySelector("#user_role");
const userStatus=document.querySelector("#user_status");

const formMessage=document.querySelector("#formMessage");


const params=new URLSearchParams(location.search);
const id=params.get("id");

function loadUserData(){

}

function handleEditUser(e){
     e.preventDefault();

    const updatedData={
        fullName:userName.value.trim(),
        email:userEmail.value.trim().toLowerCase(),
        role:userRole.value,
        isActive:userStatus.value=="true"
    }
    console.log(updatedData);
}

editUserForm.addEventListener("submit",handleEditUser);