import { useParams } from "react-router-dom";

function Users(){
 const { name } = useParams()
return(
    <h1>user: { name }</h1>
)
}

export default Users;