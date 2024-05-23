const modal = document.getElementById("addStudentModal");
const deleteModal = document.getElementById("deleteStudentModal");
const form = modal.querySelector('#form');
const addStudentBtn = document.getElementById("addRowBtn");
const deleteStudent = document.querySelector(".btn-danger");
const errorDisplay = document.querySelector('#divErrors');


/*document.addEventListener('DOMContentLoaded', function () {
    const deleteButtons = document.querySelectorAll('.btn-delete');

    deleteButtons.forEach(button => {
        button.addEventListener('click', function () {

        });
    });
});*/

async function sendRequest(data) {
    const urlEncodedData = new URLSearchParams();
    for (const key in data) {
      urlEncodedData.append(key, data[key]);
    }
  
    const response = await fetch("validation.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: urlEncodedData
    });
  
    const result = await response.json(); 
  
    if (!result.status) {
      if (result.error && result.error.message) {
        errorDisplay.classList.remove("d-none");  
        errorDisplay.classList.add("d-block");  
        errorDisplay.textContent = result.error.message;
      }
    }
  
    return result.status; 
  }
  
function getEmptyObject(){
    let emptyObject = {
        id: "",
        group: "",
        firstName: "",
        lastName: "",
        gender: "",
        birthday: "",
        status: false
    };
    return emptyObject;
}

function assignBufferValuesFromForm(bufferObj){
    bufferObj.group = form.querySelector('#group').value;
    bufferObj.name = form.querySelector('#studentName').value;
    bufferObj.gender = form.querySelector('#gender').value;
    let birthday = form.querySelector('#birthday-date').value;
    let parts = birthday.split('-');
    bufferObj.birthday = parts[2] + '.' + parts[1] + '.' + parts[0];
    bufferObj.status = form.querySelector('#flexSwitchCheckDefault').checked;
}

function formIsValid(tmp) {
    return tmp.group && tmp.name && tmp.gender && tmp.birthday;
}

function getNewRow(tmp){
    const newRow = 
    `<tr id="tr${rowCount}">
        <td><input type="checkbox"></td>
        <td>PZ-2${tmp.group}</td>
        <td class="td-name">${tmp.name}</td>
        <td>${tmp.gender ? "Female": "Male"}</td>
        <td>${tmp.birthday}</td>
        <td>${tmp.status 
            ? '<span class="status-circle status-green"></span>' 
            : '<span class="status-circle status-grey"></span>'}
        </td>
        <td>
            <button class="btn btn-white border btn-edit" data-bs-toggle="modal" data-bs-target="#addStudentModal"><i class="bi bi-pencil-fill"></i></button>
            <button class="btn btn-white border btn-delete" data-bs-toggle="modal" data-bs-target="#deleteStudentModal"><i class="bi bi-x-lg"></i></button>
        </td>
    </tr>`;
    return newRow;

}

let tmp = getEmptyObject();
let editFlag = false;
let addFlag = false;
let rowCount = 0;
let currId;

document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.querySelector('tbody');

    document.getElementById("form").addEventListener('submit', async function (event) {
        event.preventDefault();
        assignBufferValuesFromForm(tmp);

        const isValid = await sendRequest(tmp);
        if (!isValid) { return; }


        if(!formIsValid(tmp))
            return;

        let newRow = getNewRow(tmp);

        if(addFlag){
            modal.querySelector('.modal-title').innerHTML = "Add Student";
            tableBody.insertAdjacentHTML('beforeend', newRow);
            rowCount++;
            currId = 'tr' + rowCount;
        }
        if(editFlag){
            let tmp = tableBody.querySelector('#' + currId);
            tmp.insertAdjacentHTML('beforebegin', newRow);
            tmp.remove();
            rowCount++;

        }
        const deleteButtons = document.querySelectorAll('.btn-delete');
        const editButtons = document.querySelectorAll('.btn-edit');

        deleteButtons.forEach(button => {
            button.addEventListener('click', function () {
                currId = button.closest('tr').id;
                let name = button.closest('tr').querySelector('.td-name').innerHTML;
                modalBody = deleteModal.querySelector('.modal-body');
                modalBody.innerHTML = `Are you sure you want delete ${name}?`;
            });
        });
        editButtons.forEach(button => {
            button.addEventListener('click', function () {
                modal.querySelector('.modal-title').innerHTML = "Edit Student";
                currId = button.closest('tr').id;
                editFlag = true;
                console.log(currId);
            });
        });

        errorDisplay.classList.remove("d-block");
        errorDisplay.classList.add("d-none");
        errorDisplay.textContent = "";

        tmp.id = currId;
        console.log(tmp);
    });

    addStudentBtn.addEventListener('click', function(){
        addFlag = true;
    })

    modal.addEventListener('hide.bs.modal', function(){
        editFlag = false;
        addFlag = false;
    })

    deleteStudent.addEventListener('click', function(){
        let tmp = tableBody.querySelector('#' + currId);
        tmp.remove();
    })

   
});

modal.addEventListener('hidden.bs.modal', event => {
            document.getElementById('group').value = "";
            document.getElementById('studentName').value = "";
            document.getElementById('gender').value = "";
            document.getElementById('birthday-date').value = "";
            document.getElementById('flexSwitchCheckDefault').checked = false;

            /*var selectedRow = document.querySelector('tr.selected');
            if (selectedRow) {
                selectedRow.classList.remove('selected');
            }*/
            divErrors.classList.remove("d-block");
            divErrors.classList.add("d-none");
            divErrors.textContent = "";
        });

  