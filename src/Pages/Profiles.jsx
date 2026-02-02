import React from "react";
import { useParams } from "react-router-dom";
function Pro() {
    const {namee}=useParams();
  return (
    <h1> {namee} , Profile</h1>
  );
}

export default Pro;
