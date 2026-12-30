const demoUsers = [
    {
        id: "1",
        name: "Maya Chen",
        role: "Student",
        email: "maya.chen@brightcampus.edu",
        status: "Active"
    },
    {
        id: "2",
        name: "Leah Brooks",
        role: "Instructor",
        email: "leah.brooks@brightcampus.edu",
        status: "Active"
    },
    {
        id: "3",
        name: "Noah Patel",
        role: "Teaching Assistant",
        email: "noah.patel@brightcampus.edu",
        status: "Active"
    },
    {
        id: "4",
        name: "Jordan Reed",
        role: "Student",
        email: "jordan.reed@brightcampus.edu",
        status: "Inactive"
    }
];


const usersTable=document.querySelector("#usersTable");
const userSearch=document.querySelector("#userSearch");
const usersCount=document.querySelector("#usersCount");

const filterBtn=document.querySelector("#filterBtn");
const sortBtn=document.querySelector("#sortBtn");
const roleFilter=document.querySelector("#roleFilter");
const sortSelect=document.querySelector("#sortSelect");


let users=[...demoUsers];

function displayAllUsers(usersRender){
    usersTable.innerHTML = "";

    usersRender.forEach(user=>{
        const row=document.createElement("tr");

        const nameCell=document.createElement("td");
        nameCell.textContent=user.name;
        
        const roleCell=document.createElement("td");
        roleCell.textContent=user.role;

        const emailCell=document.createElement("td");
        emailCell.textContent=user.email;

        const statusCell=document.createElement("td");
        statusCell.textContent=user.status;

        row.append(nameCell,roleCell,emailCell,statusCell);

        usersTable.appendChild(row);
    });

    usersCount.textContent=`Showing ${usersRender.length} of ${users.length} users`
    
}


function applyFilters(){
    const searchValue=userSearch.value.trim().toLowerCase();

    const result=users.filter(user=>{
        const matchSearch=user.name.toLocaleLowerCase().includes(searchValue)||
        user.email.toLocaleLowerCase().includes(searchValue);

        const matchRole=roleFilter.value==="all" || user.role===roleFilter.value;

        return matchSearch && matchRole;
    })

    result.sort((a,b)=>{
        if(sortSelect.value==="asc"){
            return a.name.localeCompare(b.name);
        }
        return b.name.localeCompare(a.name);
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