import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserAuth } from "../context/AuthContext";

const Signup = () => {

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [loading, setLoading] = useState(false)
const [error, setError] = useState(false)
const [emailSent, setEmailSent] = useState(false)

const {signUpNewUser} = UserAuth()
const navigate = useNavigate()

const handleReturningHome = (e) =>{
  e.preventDefault()
  navigate("/signin")
}


const handleSignup = async (e) => {
  e.preventDefault()
  setLoading(true)
  setError(false)

  try {
    const results = await signUpNewUser(email, password)
    if(results.success){
      setEmailSent(true)
    } else if (results.error) {
      if (results.error.message?.includes('already registered') || 
          results.error.message?.includes('already exists')) {
        setError('You already have an account! Please sign in instead.')
      } else {
        setError(results.error.message || 'An error occurred during signup')
      }
    }


  } catch (err) {
    setError('an error occured')
  } finally {
    setLoading(false)
  }

}

if (emailSent) {
  return (
    <div className="max-w-md m-auto pt-24">
      <div className="flex flex-col items-center text-center pt-12">
        <h2 className="font-bold pb-2">Please check your email for verification</h2>
        <button 
          className="mt-6 w-full"
          onClick={handleReturningHome}
        >
          Return to sign in
        </button>
      </div>
    </div>
  )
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