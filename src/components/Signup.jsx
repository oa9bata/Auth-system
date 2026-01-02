import react, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";

const Signup = () => {

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [loading, setLoading] = useState(false)
const [error, setError] = useState(false)

const {session, signUpNewUser} = UserAuth()
const navigate = useNavigate()

const handleSignup = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const results = await signUpNewUser(email, password)
    if(results.success){
      navigate("/dashboard")
    }

  } catch (err) {
    setError('an error occured', err)
  } finally {
    setLoading(false)
  }

}


return (
<div>
  <form onSubmit={handleSignup} className="max-w-md m-auto pt-24">
    <h2 className="font-bold pb-2">Signing up today!</h2>
    <p>Already have an account? <Link to="/signin">Sign in!</Link></p>
    <div className="flex flex-col pt-12">

    <input 
    className="p-3 mt-6 bg-black rounded-full"
    type="email"
    name="newEmail"
    id="userNewEmail" 
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Email"
     />
     <input 
    className="p-3 mt-6 bg-black rounded-full"
    type="password"
    name="newPassword"
    id="userNewPassword"
    onChange={(e) => setPassword(e.target.value)}
    placeholder="********"
     />
     <button 
     className="mt-6 w-full"
     type="submit"
     disabled={loading}
     >Sign up</button>
     {error && <p className="text-center text-red-600 pt-4">{error}</p>}

    </div>
  </form>
</div>
)
}

export default Signup;