import {
FaUtensils,
FaTruck,
FaLeaf
} from "react-icons/fa";


function DonationAnalytics(){

return(

<div className="
bg-gradient-to-r
from-green-500
to-emerald-600
rounded-3xl
p-8
text-white
">


<h2 className="
text-3xl
font-bold
">

📊 Donation Analytics

</h2>



<div className="
grid
md:grid-cols-3
gap-6
mt-8
">



<div className="
bg-white/20
rounded-2xl
p-6
">

<FaUtensils className="
text-4xl
"/>


<h3 className="
text-3xl
font-bold
mt-3
">

8500

</h3>


<p>

Meals Rescued

</p>


</div>





<div className="
bg-white/20
rounded-2xl
p-6
">

<FaTruck className="
text-4xl
"/>


<h3 className="
text-3xl
font-bold
mt-3
">

320

</h3>


<p>

Completed Pickups

</p>


</div>





<div className="
bg-white/20
rounded-2xl
p-6
">

<FaLeaf className="
text-4xl
"/>


<h3 className="
text-3xl
font-bold
mt-3
">

2.5T

</h3>


<p>

CO₂ Reduced

</p>


</div>



</div>


</div>

)

}


export default DonationAnalytics;