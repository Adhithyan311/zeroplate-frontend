import {
  FaCheckCircle,
  FaTruck,
  FaBoxOpen
} from "react-icons/fa";


function PickupTracker(){

return(

<div className="
bg-white
rounded-3xl
shadow-lg
p-8
">


<h2 className="
text-3xl
font-bold
mb-8
">

📍 Pickup Tracking

</h2>



<div className="
space-y-6
">


<div className="
flex
items-center
gap-4
">

<div className="
bg-green-500
text-white
w-12
h-12
rounded-full
flex
items-center
justify-center
">

<FaCheckCircle/>

</div>


<div>

<h3 className="
font-bold
text-lg
">

Donation Accepted

</h3>

<p className="
text-gray-500
">

NGO accepted the food request

</p>

</div>


</div>





<div className="
flex
items-center
gap-4
">


<div className="
bg-orange-500
text-white
w-12
h-12
rounded-full
flex
items-center
justify-center
">

<FaTruck/>

</div>


<div>

<h3 className="
font-bold
text-lg
">

Pickup In Progress

</h3>


<p className="
text-gray-500
">

Volunteer is collecting food

</p>


</div>


</div>





<div className="
flex
items-center
gap-4
">


<div className="
bg-gray-300
text-white
w-12
h-12
rounded-full
flex
items-center
justify-center
">

<FaBoxOpen/>

</div>


<div>

<h3 className="
font-bold
text-lg
">

Delivered

</h3>


<p className="
text-gray-500
">

Food reaches people in need

</p>


</div>


</div>



</div>



</div>

)

}


export default PickupTracker;