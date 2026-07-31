import { motion } from "framer-motion";


function BadgeCard({
emoji,
title,
description
}){


return(

<motion.div

whileHover={{
y:-8,
scale:1.03
}}

className="
bg-white
rounded-3xl
shadow-lg
p-6
text-center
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
text-gray-500
mt-2
">

{description}

</p>


</motion.div>


)


}


export default BadgeCard;