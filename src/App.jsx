import React from 'react'

const App = () => {
   //non parametrized 
  const handleclick= ()=>{
    alert("Bura na mano holi");
  }
   // parametrized  means parameter accept kr rha h 
  const handleclick2= (msg)=>{
    alert(msg);
  }
//curly braces k andar js ka code chalta hai if yehi
     //call dediya to button click hone se pehle hi chal jayega isliye  handleclick2 me ek fat function ka use kiya hai
     //fat function arrow function ko bolte hai and onclick ka mtlb addeventlistener hai idhar and jo handle fn hai vo handler hai jo event handle krta hai 
  return (
    <>                                
    <div>Aaj hai diwali</div>
    <button onClick={handleclick}>Toh kya</button>   
    <button onClick={()=>handleclick2("chal ghar ghar khel")}>Are toh kya!</button>
    </>
  )
}

export default App