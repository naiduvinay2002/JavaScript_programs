async function fetchData() {
   let res= await fetch("http://localhost:3000/student") 
   try{
        if(!res.ok){
            throw new Error("something went wrong");
        }

        let data= await res.json();
        showData(data);
   }
   catch(err){
    console.error(err.message);
   }
}

async function showData(data){
    let container= document.getElementById("container");
    let item=document.createElement("div");
     item.innerHTML=data.map((student)=>{
        return `
            <p>Id: ${student.id}</p>
            <p>Name: ${student.name}</p>
            <button id='deletebtn${student.id}'>Delete</button>
            <button id='editbtn${student.id}'>Edit</button>`
     }).join("");

     container.appendChild(item);

    data.forEach(student=>{
        let deletebtn=document.getElementById(`deletebtn${student.id}`)
        let editbtn=document.getElementById(`editbtn${student.id}`)
        deletebtn.onclick= ()=>{
            deleteData(student.id)
        }
        editbtn.onclick= ()=>{
            editData(student.id)
        }
    });   
    
}

//delete data
async function deleteData(id){
    let res= await fetch(`http://localhost:3000/student/${id}`,{
        method:"DELETE"
    })
    try{
        if(!res.ok){
            throw new Error("Something went wrong");
        }
        alert("data deleted successfully");
    }
    catch(err){
        console.log(err.message);
    }
}

//edit data
async function editData(id){
    let studentId= document.getElementById("id");
    let studentName= document.getElementById("name");
    let image= document.getElementById("image");

    let res= await fetch(`http://localhost:3000/student/${id}`);
    
    try{
        if(!res.ok){
            throw new Error("Data not getting into input fields");
        }
        let data = await res.json();
        studentId.value = data.id;
        studentName.value = data.name;
        image.value = data.image; // Assuming the student object has an 'image' property
        
    }
    catch(err){
        console.log(err.message);
    }
}

async function saveData(){
    let studentId= document.getElementById("id").value;
    let studentName= document.getElementById("name").value;
    let image= document.getElementById("image").value; 

    let obj={
        "name": studentName,
        "image": image
    }

    let stMethod= studentId ? "PUT" : "POST";
    const URL=studentId? `http://localhost:3000/student/${studentId}` : "http://localhost:3000/student";

    let res= await fetch(URL,{
        method: stMethod,
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
    })
    try{
        if(!res.ok){
            throw new Error("Data not updated");
        }
        alert("Data Updated successfully");
    }
    catch(err){
        console.error(err.message);
    }
}

document.addEventListener("DOMContentLoaded", fetchData);
