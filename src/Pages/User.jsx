import React from "react";
import { useParams } from "react-router-dom";
function UserPage(){
    const {name}= useParams();
    return(
        <h1>Hii {name}, Good to see you.</h1>
    );
}
export default UserPage;