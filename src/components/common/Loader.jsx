import { motion } from "framer-motion";
import mascot from "../../assets/images/zero-mascot.svg";


function Loader(){

return(

<div className="
fixed
inset-0
bg-gradient-to-br
from-green-50
to-emerald-100
flex
items-center
justify-center
z-50
">


<div className="
text-center
">


<motion.img

src={mascot}

alt="Zero AI"

className="
w-40
mx-auto
"

animate={{

y:[-10,10,-10]

}}

transition={{

duration:2,

repeat:Infinity

}}

/>




<h1 className="
text-4xl
font-black
text-green-700
mt-6
">

ZeroPlate AI

</h1>



<p className="
text-gray-600
mt-3
text-lg
">

Rescuing meals, creating impact 🌱

</p>




<div className="
w-64
h-3
bg-green-200
rounded-full
mt-6
overflow-hidden
">


<motion.div

className="
h-full
bg-green-600
rounded-full
"

initial={{

width:0

}}

animate={{

width:"100%"

}}

transition={{

duration:2

}}

/>


</div>



</div>


</div>

)

}


export default Loader;