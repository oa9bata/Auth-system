import { UserAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
const {session, signOut} = UserAuth()
const navigate = useNavigate();


const handleSignOut = async (e) => {
e.preventDefault()
    try{
await signOut()
navigate('/')

} catch (err){
    console.log('an error occured');
    
}
}

return (
    <div>
    <h1>Dashboard</h1>
    <h5>hello {session?.user?.email}!!</h5>
    <button className="m-4" onClick={handleSignOut}>SignOut</button>
    </div>
)
}
export default Dashboard;