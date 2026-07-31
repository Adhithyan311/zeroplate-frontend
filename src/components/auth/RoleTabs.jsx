import { motion } from "framer-motion";

const roles = [
  {
    id: "donor",
    label: "Donor",
  },
  {
    id: "ngo",
    label: "NGO",
  },
  {
    id: "volunteer",
    label: "Volunteer",
  },
];

function RoleTabs({ selectedRole, setSelectedRole }) {
  return (
    <div className="mt-8 mb-2">
        <div className="blob blob1"></div>
<div className="blob blob2"></div>
      <div className="bg-[#F4F7F5] rounded-2xl p-1 flex">

        {roles.map((role) => (

          <button
            key={role.id}
            onClick={() => setSelectedRole(role.id)}
            className="relative flex-1 h-11 rounded-xl text-sm font-semibold overflow-hidden"
          >

            {selectedRole === role.id && (

              <motion.div
                layoutId="active-role"
                transition={{
                  type: "spring",
                  stiffness: 450,
                  damping: 35,
                }}
                className="absolute inset-0 rounded-xl bg-[#15803D]"
              />

            )}

            <span
              className={`relative z-10 transition-colors duration-300 ${
                selectedRole === role.id
                  ? "text-white"
                  : "text-gray-600"
              }`}
            >

              {role.label}

            </span>

          </button>

        ))}

      </div>

    </div>
  );
}

export default RoleTabs;