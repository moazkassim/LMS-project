import AdminService from "../services/AdminService.js";

const adminService=new AdminService();

const usersTable=document.querySelector("#usersTable");
const userSearch=document.querySelector("#userSearch");
const usersCount=document.querySelector("#usersCount");

const filterBtn=document.querySelector("#filterBtn");
const sortBtn=document.querySelector("#sortBtn");
const roleFilter=document.querySelector("#roleFilter");
const sortSelect=document.querySelector("#sortSelect");


let users=adminService.getAllUsers() || [];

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

    usersRender.forEach(user=>{
        const row=document.createElement("tr");

        const nameCell=document.createElement("td");
        nameCell.textContent =user.fullName;
        
        const roleCell=document.createElement("td");
        roleCell.textContent=getRoleName(user.role);

        const emailCell=document.createElement("td");
        emailCell.textContent=user.email;

        const statusCell=document.createElement("td");
        statusCell.textContent=user.isActive?"Active":"Inactive";

        row.append(nameCell,roleCell,emailCell,statusCell);

        usersTable.appendChild(row);
    });

    usersCount.textContent=`Showing ${usersRender.length} of ${users.length} users`
    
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
}

initUsers();