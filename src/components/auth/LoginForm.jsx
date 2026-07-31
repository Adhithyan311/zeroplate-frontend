import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock
} from "react-icons/fa";

import Button from "../common/Button";
import SocialLogin from "./SocialLogin";


function LoginForm() {


const navigate = useNavigate();


const [showPassword,setShowPassword]=useState(false);



const handleLogin=(e)=>{

  e.preventDefault();

  console.log("LOGIN CLICKED");

  navigate("/donor");

};



return (


<form

onSubmit={handleLogin}

className="
bg-white/90
backdrop-blur-lg
rounded-3xl
shadow-2xl
p-10
w-full
max-w-md
"


>


<h2 className="
text-3xl
font-bold
text-center
mb-2
">

Welcome Back 👋

</h2>



<p className="
text-center
text-gray-500
mb-8
">

Sign in to continue your kindness journey.

</p>





<div className="mb-5">


<label className="block mb-2 font-medium">

Email

</label>



<div className="
flex
items-center
border
rounded-xl
px-4
">


<FaEnvelope className="text-gray-400"/>


<input

type="email"

placeholder="Enter your email"

className="
w-full
p-4
outline-none
"

required

/>


</div>


</div>







<div>


<label className="block mb-2 font-medium">

Password

</label>



<div className="
flex
items-center
border
rounded-xl
px-4
">


<FaLock className="text-gray-400"/>



<input

type={showPassword ? "text":"password"}

placeholder="Enter your password"

className="
w-full
p-4
outline-none
"

required

/>




<button

type="button"

onClick={()=>setShowPassword(!showPassword)}

>


{

showPassword ?

<FaEyeSlash/>

:

<FaEye/>

}


</button>



</div>


</div>





<div className="
flex
justify-between
mt-6
text-sm
">


<label className="
flex
gap-2
">


<input type="checkbox"/>


Remember Me


</label>



<button

type="button"

className="
text-green-600
"

>

Forgot Password?

</button>



</div>






<div className="mt-8">


<Button type="submit">
  Login
</Button>


</div>





<SocialLogin />





<p className="
text-center
mt-6
text-gray-500
">


Don't have an account?


<span className="
text-green-600
font-semibold
cursor-pointer
">


Register


</span>


</p>





</form>


);


}


export default LoginForm;