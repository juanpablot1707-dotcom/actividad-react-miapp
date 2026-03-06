import { useState } from "react";
import "../styles/form.css";

function Login(){

const [correo,setCorreo] = useState("");
const [password,setPassword] = useState("");

const enviar = (e)=>{
    e.preventDefault();
    console.log(correo,password);
}

return(
<div className="form-container">

<h2>Login</h2>

<form onSubmit={enviar}>

<input
type="email"
placeholder="Correo electrónico"
value={correo}
onChange={(e)=>setCorreo(e.target.value)}
/>

<input
type="password"
placeholder="Contraseña"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button>Ingresar</button>

</form>

</div>
)

}

export default Login