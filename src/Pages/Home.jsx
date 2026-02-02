import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function HomePage(){
    const [name,setname]=useState();
    const navigate=useNavigate();
    function GoToUserPage(){
        navigate(`/User/${name}`)
    }
    return(<>
        <p>Welcome , This is the Home Page</p>
        <input type="text" placeholder="Enter your name" onChange={(e)=>{setname(
            e.target.value)   }} value={name}/>
    <button onClick={()=>{GoToUserPage()}}>Proceed</button>
    </>
    );
}
export default HomePage;