import "../styles/table.css";

function Usuarios(){

const usuarios = [
{id:1, nombre:"Juan", correo:"juansinmiedo@gmail.com"},
{id:2, nombre:"Marcela", correo:"marcela06@gmail.com"},
{id:3, nombre:"Carlos", correo:"carlosduty666@gmail.com"},
{id:4, nombre:"Ana", correo:"anamilena@gmail.com"}
]

return(

<div>

<h2>MI APP REACT JP</h2>

<table>

<thead>
<tr>
<th>ID</th>
<th>Nombre</th>
<th>Correo</th>
</tr>
</thead>

<tbody>

{usuarios.map((u)=>(
<tr key={u.id}>
<td>{u.id}</td>
<td>{u.nombre}</td>
<td>{u.correo}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default Usuarios