import DashboardLayout from "../../layouts/DashboardLayout";
import {
  FaMapMarkerAlt,
  FaRobot,
  FaHandsHelping,
} from "react-icons/fa";
import { motion } from "framer-motion";

function NGOMap() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <div>
          <span
            className="
              inline-flex
              items-center
              rounded-full
              bg-emerald-50
              px-3
              py-1
              text-xs
              font-semibold
              text-emerald-700
              border
              border-emerald-100
            "
          >
            AI Powered Discovery
          </span>

          <h1
            className="
              mt-3
              text-5xl
              font-black
              text-slate-900
            "
          >
            📍 Nearby NGOs
          </h1>

          <p
            className="
              mt-2
              text-lg
              text-slate-500
            "
          >
            Find trusted food rescue partners near your donation location.
          </p>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          className="
            h-[500px]
            rounded-3xl
            border
            border-slate-200
            bg-gradient-to-br
            from-emerald-50
            via-white
            to-green-50
            shadow-sm
            flex
            items-center
            justify-center
            overflow-hidden
          "
        >
          <div className="text-center">

            {/* Icon */}
            <div
              className="
                mx-auto
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-white
                shadow-sm
                border
                border-emerald-100
              "
            >
              <FaMapMarkerAlt className="text-5xl text-emerald-600" />
            </div>

            <h2
              className="
                mt-6
                text-3xl
                font-bold
                text-slate-900
              "
            >
              Finding Nearby NGOs
            </h2>

            <p
              className="
                mt-3
                max-w-md
                text-gray-500
                mx-auto
              "
            >
              ZeroPlate AI is preparing the best food rescue matches based on
              your donation location, food category and urgency.
            </p>

            {/* Status */}
            <div
              className="
                mt-8
                flex
                flex-wrap
                justify-center
                gap-4
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-emerald-200
                  bg-white
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-emerald-700
                  shadow-sm
                "
              >
                <FaRobot />
                AI Matching Active
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-blue-200
                  bg-white
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-blue-700
                  shadow-sm
                "
              >
                <FaHandsHelping />
                NGO Network Ready
              </div>
            </div>

            {/* AI Suggestion */}
            <div
              className="
                mt-8
                max-w-md
                rounded-2xl
                border
                border-emerald-100
                bg-white
                p-5
                shadow-sm
                mx-auto
                text-left
              "
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🤖</span>

                <h3
                  className="
                    font-semibold
                    text-emerald-700
                  "
                >
                  ZeroPlate AI Suggestion
                </h3>
              </div>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-slate-600
                "
              >
                Pickup partners will be suggested within the next 2 hours,
                prioritizing the closest verified NGOs to ensure faster food
                rescue and minimal wastage.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </DashboardLayout>
  );
}

export default NGOMap;