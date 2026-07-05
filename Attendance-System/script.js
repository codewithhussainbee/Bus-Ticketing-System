let attendance =
JSON.parse(localStorage.getItem("attendance")) || [];

displayAttendance();

function markAttendance(){

    const name=document.getElementById("name").value;

    const status=document.getElementById("status").value;

    if(name===""){

        alert("Enter Employee Name");
        return;

    }

    const today=new Date().toLocaleDateString();

    attendance.push({

        name:name,
        status:status,
        date:today

    });

    localStorage.setItem("attendance",
    JSON.stringify(attendance));

    document.getElementById("name").value="";

    displayAttendance();

}

function displayAttendance(){

    const list=document.getElementById("attendanceList");

    list.innerHTML="";

    attendance.forEach((record,index)=>{

        list.innerHTML+=`

        <tr>

        <td>${record.name}</td>

        <td>${record.status}</td>

        <td>${record.date}</td>

        <td>

        <button class="delete"
        onclick="deleteRecord(${index})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

}

function deleteRecord(index){

    attendance.splice(index,1);

    localStorage.setItem("attendance",
    JSON.stringify(attendance));

    displayAttendance();

}