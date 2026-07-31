import { motion } from "framer-motion";

function RewardHero(){

return(

<motion.div

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

className="
bg-gradient-to-r
from-green-500
to-emerald-600
rounded-3xl
p-10
text-white
shadow-xl
"


>


<div className="
flex
flex-col
lg:flex-row
justify-between
items-center
">


<div>

<h1 className="
text-5xl
font-black
">

🎁 ZeroPlate Rewards

</h1>


<p className="
mt-4
text-xl
opacity-90
">

Your kindness creates real-world impact.

</p>


<p className="
mt-6
text-3xl
font-bold
">

🌱 Level 5 Food Hero

</p>


</div>



<div className="
text-[120px]
">

🏆

</div>



</div>


</motion.div>

)

}


export default RewardHero;