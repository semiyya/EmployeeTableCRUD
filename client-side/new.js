
async function fetchData() {
    try{
        const res=await fetch("http://localhost:3003/getemployee")
    
      const employee=await res.json()
       console.log(employee);
       
       let str=""
       employee.map((data)=>{
        str +=`
           <tr>
          <td><input type="text" style="width:150px;border:none;font-size:16px" value="${data.ename}"name="ename"id="name-${data._id}" disabled=true></td>
            <td><input type="text"style="width:150px;border:none;font-size:16px" value="${data.edestination}"name="edestination"id="edestination-${data._id}"disabled=true></td>
          <td><input type="text" style="width:150px;border:none;font-size:16px"value="${data.esalary}"name="esalary"id="esalary-${data._id}"disabled=true></td>
          <td><input type="text" style="width:150px;border:none;font-size:16px"value="${data.eexp}"name="eexp"id="eexp-${data._id}"disabled=true</td>
          <td><button onclick="handlesave('${data._id}')" id="save">Save</button>
          <button onclick="handleclick('${data._id}')" id="edit">Edit</button>
          <button onclick="handledelete('${data._id}')"id="delete">Delete</button>
          </td>
         </tr>
      `

        
    })

     document.getElementById('details').innerHTML=str


    }
    catch(error){
 console.log(error)
    }
    
}
fetchData();
function handleclick(id)
{
  document.getElementById(`name-${id}`).disabled=false;
  document.getElementById(`edestination-${id}`).disabled=false;
  document.getElementById(`esalary-${id}`).disabled=false;
  document.getElementById(`eexp-${id}`).disabled=false;
  
}
async function handlesave(id)
{
  let name=document.getElementById(`name-${id}`).value//set the updated value in the td column.or the vlaue we gave after the edit(current value)
  let desi=document.getElementById(`edestination-${id}`).value
  let salary=document.getElementById(`esalary-${id}`).value
  let exp=document.getElementById(`eexp-${id}`).value
  const data={id,name,desi,salary,exp}
  console.log(data);
  const jsondata=JSON.stringify(data)//convert the javascript object into JSON string(text)format.Bcause the APIs accept JSON string only..
  const res=await fetch('http://localhost:3003/update',{
    "method":"PUT",
    "content-Type":"text/json",
    "body":jsondata
  })
  const result=await res.text()
  if(result=="success")
  {
    alert("updated data")
    fetchData()
  }
  else{
    alert("upadation failed")
  }

}
async function handledelete(id)
{
  const res=await fetch("http://localhost:3003/delete",{
    "method":"DELETE",
    "content-Type":"text/plain",
    "body":id
  })
  const result= await res.text();
  if(result=="success")
  {
    alert("deleted succesfully")
    fetchData()
  }
  else{
    alert("deletion failed")
  }

}






