import { useEffect,useState } from "react";

function Person()
{
    const url="https://68fafd5d94ec96066024374e.mockapi.io/city";
    let [students,setStudents]=useState([]);

    useEffect(function(){

        
    fetch(url).then(function(data){
        return data.json();
    }).then(function(mydata){
        console.log(mydata);
        setStudents(mydata);
    }).catch(function(error){
        console.log(error);
    })
},[])
function add()
{
let newstu={id:20,name:"basit",city:"coimbatore"}
fetch(url,)
}
    return(
        <div>
        <h1>Person component</h1>
        <button onClick={add}>Add</button>
        {
        students.map((item,index)=>(
            <h4 key={index}>{item.id}   |    {item.name}    |    {item.city}</h4>
        ))
    }
        </div>
    );
}
export default Person;