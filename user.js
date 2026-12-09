
async function displayData() {
    let res= await fetch("http://localhost:3000/student")

    try {
        if(!res.ok){
            throw new Error("Data not getting");
        }
        let data=await res.json();
        show(data);
    } catch (error) {
        console.log(error.message);
        
    }
}

async function show(data){
    let container=document.getElementById("container");
    let item=document.createElement("div");
    item.innerHTML=data.map(student=>{
        return `
            <p>Name: ${student.name}</p>
            <img src="${student.image}" alt="image" width="100px" height="100px">`
    }).join("  ");
    container.append(item);
}
displayData();