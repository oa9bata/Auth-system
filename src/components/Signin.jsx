import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

const Signin = () => {

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [loading, setLoading] = useState(false)
const [error, setError] = useState(false)

const {session, signInUser} = UserAuth()
const navigate = useNavigate()

const handleSignin = async (e) => {
  e.preventDefault()
  setLoading(true)

  try {
    const results = await signInUser(email, password)
    if(results.success){
      navigate("/dashboard")
    } else if(!results.success){
        if(results.error?.includes('Email not confirmed') || results.error?.includes('not confirmed')) {
    setError('Please verify your email before signing in. Check your inbox!')
  } else {
    setError('Email or password is wrong. Please try again')
  }
    }

  

  } catch (err) {
    setError('an error occured')
  } finally {
    setLoading(false)
  }

}


return (
<div>
  <form onSubmit={handleSignin} className="max-w-md m-auto pt-24">
    <h2 className="font-bold pb-2">Sign in!</h2>
    <p>Don't have an account? <Link to="/signup">Sign up!</Link></p>
    <div className="flex flex-col pt-12">

    <input 
    className="p-3 mt-6 bg-black rounded-full"
    type="email"
    name="email"
    id="userEmail" 
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Email"
     />
     <input 
    className="p-3 mt-6 bg-black rounded-full"
    type="password"
    name="password"
    id="userPassword"
    onChange={(e) => setPassword(e.target.value)}
    placeholder="********"
     />
     <button 
     className="mt-6 w-full"
     type="submit"
     disabled={loading}
     >Sign in</button>
     {error && <p className="text-center text-red-600 pt-4">{error}</p>}

    </div>
  </form>
</div>
)
}

export default Signin;