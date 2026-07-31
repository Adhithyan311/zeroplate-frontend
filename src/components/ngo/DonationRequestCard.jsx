import {
FaMapMarkerAlt,
FaClock
} from "react-icons/fa";


function DonationRequestCard(){

return(

<div className="
bg-white
rounded-3xl
shadow-lg
p-6
">


<div className="
flex
justify-between
">


<div>

<h2 className="
text-2xl
font-bold
">

🍱 40 Food Packets

</h2>


<p className="
text-gray-500
mt-2
">

Donor: Vidya

</p>


</div>



<span className="
bg-yellow-100
text-yellow-700
px-4
py-2
rounded-full
">

Pending

</span>


</div>




<div className="
mt-5
space-y-3
text-gray-500
">


<p className="
flex
gap-2
items-center
">

<FaMapMarkerAlt/>

Technopark

</p>


<p className="
flex
gap-2
items-center
">

<FaClock/>

Pickup within 2 hours

</p>


</div>





<div className="
flex
gap-4
mt-6
">


<button

className="
bg-green-600
text-white
px-6
py-3
rounded-full
"

>

Accept

</button>



<button

className="
bg-red-500
text-white
px-6
py-3
rounded-full
"

>

Reject

</button>



</div>



</div>

)

}


export default DonationRequestCard;