import { motion } from "framer-motion";
import Logo from "../../assets/logo/zeroplate-logo.png";

function LeftPanel() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">

      {/* Decorative Blobs */}

      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-green-200/30 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-lime-200/20 blur-3xl"></div>

      {/* Logo */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <img
          src={Logo}
          alt="ZeroPlate AI"
          className="w-72"
        />
      </motion.div>

      {/* Quote Card */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .2 }}
        className="relative z-10 bg-white rounded-3xl shadow-xl p-8 max-w-md"
      >

        <h3 className="text-2xl font-bold text-[#15803D]">

          Welcome Back 👋

        </h3>

        <p className="mt-4 text-gray-600 leading-8">

          Every rescued meal brings hope to someone in need.

          <br />

          Together, we reduce waste and spread kindness.

        </p>

      </motion.div>

    </div>
  );
}

export default LeftPanel;