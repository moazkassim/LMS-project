import { Guard } from "../core/Guard.js";

Guard.requireRole("admin");

import AdminService from "../services/AdminService.js";

const adminService=new AdminService();

const usersTable=document.querySelector("#usersTable");
const userSearch=document.querySelector("#userSearch");
const usersCount=document.querySelector("#usersCount");

const filterBtn=document.querySelector("#filterBtn");
const sortBtn=document.querySelector("#sortBtn");
const roleFilter=document.querySelector("#roleFilter");
const sortSelect=document.querySelector("#sortSelect");

const prevBtn=document.querySelector("#prevBtn");
const nextBtn=document.querySelector("#nextBtn");
const currentPage=document.querySelector("#currentPage");

const successMessage=document.querySelector("#successMessage");
const params=new URLSearchParams(location.search);
const messages={
    created: "User created successfully.",
    updated:"Account updated successfully.",
    deleted:"Account deleted successfully.",
    deactivated:"Account deactivated successfully.",
    activated:"Account activated successfully."
}

const successType=params.get("success");

if(messages[successType]){
    successMessage.textContent=messages[successType];
    successMessage.hidden=false;
    successMessage.style.marginBottom="20px";
     setTimeout(() => {
        successMessage.hidden = true;
    }, 2000);
    window.history.replaceState({}, "", location.pathname);
}


let users=adminService.getAllUsers() || [];
const USERS_PER_PAGE=5;

let currentPageNumber=1;
let filteredUsers=[...users];

function getRoleName(role){
    const roles={
        student:"Student",
        instructor:"Instructor",
        ta:"Teaching Assistant",
        admin:"Admin"
    }
    return roles[role] || role
}

function displayAllUsers(usersRender){
    usersTable.innerHTML = "";
    const totalPages=Math.ceil(usersRender.length / USERS_PER_PAGE);

    if(currentPageNumber> totalPages){
        currentPageNumber=Math.max(1,totalPages);
    }

    const startIndex=(currentPageNumber-1) * USERS_PER_PAGE;
    const endIndex=startIndex+USERS_PER_PAGE;
    const usersToDisplay=usersRender.slice(startIndex,endIndex);


    usersToDisplay.forEach(user=>{
        const row=document.createElement("tr");

        const nameCell=document.createElement("td");
        nameCell.textContent =user.fullName;
        
        const roleCell=document.createElement("td");
        roleCell.textContent=getRoleName(user.role);

        const emailCell=document.createElement("td");
        emailCell.textContent=user.email;

        const statusCell=document.createElement("td");
        statusCell.textContent=user.isActive?"Active":"Inactive";

        const actionsCell = document.createElement("td");

        const editLink = document.createElement("a");

        editLink.href = `./edit-user.html?id=${user.id}`;
        editLink.textContent = "Edit";
        editLink.className = "btn ghost";

        actionsCell.appendChild(editLink);

        row.append(nameCell,roleCell,emailCell,statusCell,actionsCell);

        usersTable.appendChild(row);
    });

    usersCount.textContent=`Showing ${usersToDisplay.length} of ${usersRender.length} users`
    currentPage.textContent=`Page ${totalPages===0?0:currentPageNumber} of ${totalPages}`;

    prevBtn.disabled=currentPageNumber===1;
    nextBtn.disabled=currentPageNumber===totalPages || totalPages===0;
    
}


function applyFilters(){
    const searchValue=userSearch.value.trim().toLowerCase();

    const result=users.filter(user=>{
        const matchSearch=user.fullName.toLowerCase().includes(searchValue)||
        user.email.toLocaleLowerCase().includes(searchValue);

        const matchRole=roleFilter.value==="all" || user.role===roleFilter.value;

        return matchSearch && matchRole;
    })

    result.sort((a,b)=>{
        if(sortSelect.value==="asc"){
            return a.fullName.localeCompare(b.fullName);
        }
        return b.fullName.localeCompare(a.fullName);
    })
    currentPageNumber=1;
    filteredUsers = result;
    displayAllUsers(result);
}


function initUsers(){
    displayAllUsers(users);

    userSearch.addEventListener("input",applyFilters);

    filterBtn.addEventListener("click",()=>{
        roleFilter.hidden=!roleFilter.hidden;
    })

    sortBtn.addEventListener("click",()=>{
        sortSelect.hidden=!sortSelect.hidden;
    })

    roleFilter.addEventListener("change",applyFilters);
    sortSelect.addEventListener("change",applyFilters);

    prevBtn.addEventListener("click",()=>{
        if(currentPageNumber>1){
            currentPageNumber--;
            displayAllUsers(filteredUsers);
        }
    })

    nextBtn.addEventListener("click",()=>{
        const totalPages=Math.ceil(filteredUsers.length/USERS_PER_PAGE);

        if(currentPageNumber<totalPages){
            currentPageNumber++;
            displayAllUsers(filteredUsers);
        }
    })
}

initUsers();