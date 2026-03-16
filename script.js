
const btnAddUser = document.querySelector("#btnAdd");
const userInputFld = document.querySelector("#userName");
const dispalyRecordId = document.querySelector("#display-records");

const btnText = btnAddUser.innerText;

let editId = null;
let dataArr = [];
let markFlagDefault = false;
let markFlag = false;

let dataString = localStorage.getItem('users') ? localStorage.getItem('users') : [];
if(dataString.length!=0){
    dataArr = JSON.parse(dataString);
    displayData(dataArr);
}

function saveData(dataArr)
{
    localStorage.setItem('users',JSON.stringify(dataArr));
    displayData(dataArr);
}

function deleteData(delId){
    dataArr.splice(delId,1);
    saveData(dataArr);
}

// Function to edit data
function editData(id){
    userInputFld.value=dataArr[id].name;
    btnAddUser.textContent = 'Update';
    editId = id;
}


function markStatus(id){
    dataArr[id].mark = true;
    markFlag = true;
    saveData(dataArr);
}

// Function to display data on screen
function displayData(dataArr){
    let statement = '';
    let markClass = '';
    dataArr.forEach((user, i) => {

        markClass = user.mark?'mark-active':'mark-deactive';
        statement += `<tr>
           <td scope="row">${i+1}</td>
           <td class="${markClass}">${user.name}</td>
           <td>
           <i class="btn text-white fa fa-edit btn-info" onclick='editData(${i})'></i> 
           <i class="btn btn-danger text-white fa fa-trash" onclick='deleteData(${i})'></i>
           <i class="btn btn-primary fa fa-check" aria-hidden="true" onclick='markStatus(${i})'></i>
           </td>
         </tr>`;
   });
   dispalyRecordId.innerHTML = statement;
}


btnAddUser.onclick = ()=>{
    let userName = userInputFld.value.trim();
    if(userName.length == 0){
        return;
    }
    if(editId != null){
         dataArr.splice(editId, 1, {
         'name': userName,
         'mark': dataArr[editId].mark
        });
        editId = null;
    }else{
        dataArr.push({
         'name': userName,
         'mark': markFlagDefault
      });
    }
    
    saveData(dataArr);
    userInputFld.value ='';
    btnAddUser.innerText = btnText; 
}






