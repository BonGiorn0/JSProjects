// -------------------BUTTONS AND WINDOWS-------------------

// Open buttons for dialog windows
let editBtn   = document.querySelectorAll(".editRow");
let addBtn    = document.querySelector(".itemAddStudent");
let deleteBtn = document.querySelectorAll(".deleteRow");

// Dialog windows
let addDialog    = document.querySelector("#addRowDialog");
let deleteDialog = document.querySelector("#deleteRowDialog");

// Close buttons for dialog windows
let closeDialogBtn  = document.querySelectorAll(".dialogClose");

// Submit buttons for dialog windows
let submitAddBtn    = document.querySelector("#submitAdd");
let submitDeleteBtn = document.querySelector("#submitDelete");

// Students table
let table = document.querySelector(".studentsTable");

// Input fields as array of tag
let genderField    = document.getElementById("genderSelectAdd");
let groupField     = document.getElementById("groupSelectAdd");
let firstNameField = document.getElementById("studentFirstNameAdd");
let lastNameField  = document.getElementById("studentLastNameAdd");
let birthdayField  = document.getElementById("studentBirthdayAdd");

// Special message
let windowMessage  = document.getElementById("windowMessage");
let correctData = false;

//import { data, state, buildTable, pageButtons, pagination } from "./js/pagination.js";


addBtn.addEventListener("click", ()=>{         // Show dialog add row
    document.getElementById("add-delete-h3").textContent = "Add student";

    firstNameField.value = '';
    lastNameField.value = '';  
    birthdayField.value = Date().data;

    addDialog.showModal();
    submitAddBtn.setAttribute("data-add", 1);
});      

/*--------------------------- Close ADD/EDIT/DELETE eventListeners -------------------------------*/ 

//  add/edit dialog window
closeDialogBtn[0].addEventListener("click",()=>{
    addDialog.close();
});
document.querySelector("#canselAdd").addEventListener("click",()=>{
    addDialog.close();
});;


//  delete dialog window
closeDialogBtn[1].addEventListener("click",()=>{
    deleteDialog.close();
});
document.querySelector("#canselDelete").addEventListener("click",()=>{
    deleteDialog.close();
});

/*--------------------------- Submit ADD/EDIT/DELETE  eventListeners -------------------------------*/ 

function ttt(event)
{
    event.preventDefault();
    
    if(submitAddBtn.getAttribute("data-add") == 1)
    {
        addRow();
    }else{
        
        editRow(Number(submitAddBtn.getAttribute("data-row-index")));
    }
}

//  delete dialog window
submitDeleteBtn.addEventListener("click", ()=>{
    deleteDialog.close();
    let row = submitDeleteBtn.getAttribute("data-row-index");
    row = Number(row);
    deleteRow(row);
});


let data = [
    /*{id: 0, group: "PZ-24", firstName: "1FGH",  lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 1},
    {id: 0, group: "PZ-24", firstName: "2FGH",  lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "3FGH",  lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "4FGH",  lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 1},
    {id: 0, group: "PZ-24", firstName: "5FGH",  lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 1},
    {id: 0, group: "PZ-24", firstName: "6FGH",  lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "7FGH",  lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "8FGH",  lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "9FGH",  lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 1},
    {id: 0, group: "PZ-24", firstName: "10FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "11FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "12FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 0},
    {id: 0, group: "PZ-24", firstName: "13FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 1},
*/];

let state = {
    querySet: data,
    page: 1,
    rows: 4
}

buildTable();
//initBtn();



function pageButtons(pages){
    let wrapper = document.getElementById("pagination-wrapper");
    wrapper.innerHTML = "";

    wrapper.innerHTML += `<button id="prevPage"><</button>`

    for(let page = 1; page <= pages; page++){
        if(state.page != page){
            wrapper.innerHTML += `<button value=${page} class="pageBtn">${page}</button>`;
        }
        else{
            wrapper.innerHTML += `<button value=${page} class="pageBtn activePage">${page}</button>`
        }
    }

    wrapper.innerHTML += `<button id="nextPage">></button>`    
}

function changePage(){
    let buttons = document.querySelectorAll(".pageBtn");

    buttons.forEach((button) => {
        button.addEventListener("click", event=>{
            let btn = Number(event.target.value);
            if(state.page == btn){
                return;
            }
            else{
                state.page = btn;
                buildTable();
                //initBtn();
                pagination(state.querySet, state.page, state.rows);
            }
        });
    });

    let prevBtn = document.querySelector('#prevPage');
    let nextBtn = document.querySelector('#nextPage');

    let pages = Math.ceil(state.querySet.length/state.rows);

    prevBtn.addEventListener('click', event=>{
        if(state.page > 1)
        {
            state.page -= 1;
            buildTable();
            //initBtn();
            pagination(state.querySet, state.page, state.rows);
        }
    });

    nextBtn.addEventListener('click', event=>{
        if(state.page < pages)
        {
            state.page += 1;
            buildTable();
            //initBtn();
            pagination(state.querySet, state.page, state.rows);
        }
    });
}

function pagination(querySet, page, rows){
    var trimStart = (page - 1) * rows;
    var trimEnd = trimStart + rows;

    var trimData = querySet.slice(trimStart, trimEnd);
    var pages = Math.ceil(querySet.length/rows);

    return {
        querySet: trimData,
        pages: pages
    }
}

function buildTable(){
    sendRequest({action: "get"}).then(()=>{
        console.log("build table ",data);
        //console.log('...');
        //console.log("state ", state.querySet);

        let trimData = pagination(state.querySet, state.page, state.rows);
        document.querySelector("#tableBody").innerHTML = ''; // clear table body

    
        //table.innerHTML ='';

        for(let i = 0; i < trimData.querySet.length; i++)
        {
            let color = "";
            if(Number(trimData.querySet[i].status) == 1){
                color = "itemStatusActive";
            }else{
                color = "itemStatus";
            }

            let row = `<tr class="dataRow" align="center">
                        <td><input type="checkbox" class="checkStatus" name="row4"></td>
                        <td> ${trimData.querySet[i].group} </td>            
                        <td> ${trimData.querySet[i].firstName + " " + trimData.querySet[i].lastName} </td>
                        <td> ${trimData.querySet[i].gender} </td>
                        <td> ${new Date(trimData.querySet[i].birthday).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' })} </td>
                        <td> <div class="${color}" style="background-color = ${color};"></div> </td>
                        <td> 
                            <div class="rowOptions"> 
                                <div class="editRow" ><i class="fa-regular fa-pen-to-square fa-xl"></i></div>
                                <div class="deleteRow" ><i class="fa-solid fa-x fa-xl"></i></div> 
                            </div> 
                        </td>
                    </tr>`;

            document.querySelector("#tableBody").innerHTML += row;
            //console.log("row ", row);
            //table.innerHTML += row;
        }
        
        pageButtons(trimData.pages);
        changePage();
        initBtn();
    });
    
}

function initBtn(){
    // Open buttons for dialog windows
    editBtn = document.querySelectorAll(".editRow");
    deleteBtn = document.querySelectorAll(".deleteRow");

    editBtn.forEach(function(button){              // Edit some row
        button.addEventListener("click", (event)=>{
            let row = ((event.target.closest('tr').rowIndex) - 1);
            submitAddBtn.setAttribute("data-row-index", row);
            submitAddBtn.setAttribute("data-add", 0);

            console.log(submitAddBtn.getAttribute("data-add"));

            row = Number(row);

            document.getElementById("genderSelectAdd").value     = data[row].gender;
            document.getElementById("groupSelectAdd").value      = data[row].group;
            document.getElementById("studentFirstNameAdd").value = data[row].firstName;
            document.getElementById("studentLastNameAdd").value  = data[row].lastName;
            document.getElementById("studentBirthdayAdd").value  = data[row].birthday;
       
            document.getElementById("add-delete-h3").textContent = "Edit student";
            addDialog.showModal();
        });
    })

    deleteBtn.forEach(function(button){            // Delete some row 
        button.addEventListener("click", (event)=>{
            let row = ((event.target.closest('tr').rowIndex) - 1);
            row = row + (state.page - 1) * state.rows;

            document.getElementById("deleteDialogMain").textContent = `Are you sure you want to delete user ${data[row].firstName} ${data[row].lastName}?`;
            deleteDialog.showModal();

            submitDeleteBtn.setAttribute("data-row-index", row);            
        });
    })
}

    
function deleteRow(row){
    sendRequest({id: data[row].id,
                 action: "delete" }).then(()=>{
        console.log("gg");
    
        data.splice(row,1);
        buildTable();
        showWindowMes();
        //initBtn();
    });
}

function addRow(){
    let student = {
        id: -1,
        group: groupField.value,
        firstName: firstNameField.value,
        lastName: lastNameField.value, 
        gender: genderField.value, 
        birthday: birthdayField.value,
        status: false,
        action: "add"
    }

    addNewStudent(student).then(() =>{
        console.log("addRow func",correctData);
        if(correctData){
            data.unshift({
                id: -1,
                group: groupField.value,
                firstName: firstNameField.value,
                lastName: lastNameField.value, 
                gender: genderField.value, 
                birthday: birthdayField.value,
                status: 0,
            });
        
            buildTable();
            //initBtn();
            addDialog.close();
            showWindowMes();
        }else{
            showWindowMes()
        }
    }).catch(error =>{

    })

}

function editRow(rowIndex){

    let student = {
        id: Number(data[rowIndex].id),
        group: document.getElementById("groupSelectAdd").value,
        firstName: document.getElementById("studentFirstNameAdd").value,
        lastName: document.getElementById("studentLastNameAdd").value, 
        gender: document.getElementById("genderSelectAdd").value, 
        birthday: document.getElementById("studentBirthdayAdd").value,
        status: data[rowIndex].status,
        action: "edit"
    }


    addNewStudent(student).then(()=>{
        if(correctData){
            
            buildTable();
            //initBtn();
            addDialog.close();
            showWindowMes();
        }else{
            showWindowMes();
        }
    }).catch(error=>{

       
    })
}

async function sendRequest(dataToSend) {
    console.log("post----------------------------------------");
    console.log("data for sending ", dataToSend);
    try{
        const response = await fetch("http://localhost:8080/website/index.php", {
        "method": "POST",
        "headers": {
            "Content-Type": "application/json; charset=utf-8"
        },
        "body": JSON.stringify(dataToSend),
        });

        console.log("response ", response);

        const dataFromResp = await response.json();

        console.log("data from response ", dataFromResp);
        

        if (!response.ok) {
            console.log("error");
            console.log(dataFromResp.description);
        }
        if(dataToSend.action == 'get'){
            if(dataFromResp['valid'] == 'true'){
                console.log("get data",dataFromResp['data'].length);
                data = [];
                for(let i = 0; i < dataFromResp['data'].length; i++){
                    data.push(dataFromResp['data'][i]);
                    state.querySet = data;
                }
            }
            else{
                data = [];
                state.querySet = data;
            }

        }else{
            windowMessage.textContent = dataFromResp['message'];
        }

        console.log("message ",dataFromResp['message']);
        console.log("----------------------------------------");
        return ((dataFromResp['valid'] == 'true')?(true):(false));
    }catch(error){
        console.log(error);
        console.log("some problems with fetch");
    }
    console.log("----------------------------------------");
}


/*async function getData(dataToSend) {
    console.log("get----------------------------------------");
    console.log("data for sending ", dataToSend);
    try{
        const response = await fetch("http://localhost:8080/website/index.php", {
        "method": "POST",
        "headers": {
            "Content-Type": "application/json; charset=utf-8"
        },
        "body": JSON.stringify(dataToSend),
        });

        console.log("response ", response);

        const dataFromResp = await response.json();

        console.log("data from response ", dataFromResp);
        

        if (!response.ok) {
            console.log("error");
            console.log(dataFromResp.description);
        }
        if(dataToSend.action == 'get'){
            console.log("get data",dataFromResp['message'].length);
            data = [];
            for(let i = 0; i < dataFromResp['message'].length; i++){
                data.push(dataFromResp['message'][i]);
                state.querySet = data;
            }
        }

        windowMessage.textContent = dataFromResp['message'];
        console.log("message ",dataFromResp['message']);

        console.log("----------------------------------------");
        return ((dataFromResp['valid'] == 'true')?(true):(false));
    }catch(error){
        console.log(error);
        console.log("some problems with fetch");
    }
    console.log("----------------------------------------");
}  */
  
async function addNewStudent(studentData) {      
    const resStatus = await sendRequest(studentData);
  
    console.log("addNewStudent func", resStatus);
    correctData = resStatus;
    
     
}
  
function showWindowMes(){
    windowMessage.setAttribute("style","visibility: visible;");

    setTimeout(()=>{windowMessage.setAttribute("style","visibility: hidden;")},5000)
}