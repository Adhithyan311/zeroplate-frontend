import { motion } from "framer-motion";


function RewardCard({
emoji,
title,
points
}){


return(

<motion.div

whileHover={{
y:-8
}}

className="
bg-white
rounded-3xl
shadow-lg
p-6
"


>


<div className="
text-6xl
">

{emoji}

</div>


<h2 className="
text-2xl
font-bold
mt-4
">

{title}

</h2>



<p className="
text-green-600
font-bold
mt-3
">

⭐ {points} XP

</p>



<button

className="
mt-5
bg-green-600
text-white
px-6
py-3
rounded-full
hover:bg-green-700
transition
"

>

Redeem

</button>


</motion.div>


)

}


export default RewardCard;