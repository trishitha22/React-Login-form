import React, { useState, useRef} from "react";
import'./login.css';
export default function Login(){
    const [name,setName] = useState("");
    const [pwd, setPwd] = useState("");
    const message = useRef();
    function handler(e){
        e.preventDefault();
        var data = {"username": name, "password": pwd};
        if (name ==="")
            message.current.innerHTML="Invalid username or password";
        else if (pwd ==="")
            message.current.innerHTML="Invalid username or password";
        else
            message.current.innerHTML="Welcome Trishitha";
    }
    return(
        <div className="container">
            <h1>Login Form</h1>
            <h3 ref={message}></h3>
            <form onSubmit={handler}>
                <input type="text" value={name} onChange = {(e)=>setName(e.target.value)}  placeholder="Username"></input>
                <input type="password" value={pwd} onChange = {(e)=>setPwd(e.target.value)}  placeholder="Password"></input>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
