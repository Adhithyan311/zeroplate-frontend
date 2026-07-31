import { motion } from "framer-motion";
import LoginForm from "../../components/auth/LoginForm";

function LoginPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FFFDF7] via-[#F7FFF9] to-[#ECFDF5]">

      {/* Background Blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-green-200 blur-3xl opacity-30"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-orange-200 blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto min-h-screen grid lg:grid-cols-2 items-center px-6">

        {/* Left */}

        <motion.div
          initial={{ opacity:0,x:-50 }}
          animate={{ opacity:1,x:0 }}
        >

          <h1 className="text-6xl font-black leading-tight">
            Welcome Back 🌱
          </h1>

          <p className="mt-6 text-xl text-gray-600 leading-9">
            Every rescued meal changes someone's life.
            Continue your kindness journey with ZeroPlate AI.
          </p>

          <div className="mt-12 bg-white rounded-3xl shadow-xl p-6 w-fit">

            <h3 className="font-bold text-green-600">
              Today's Motivation ❤️
            </h3>

            <p className="mt-3 text-gray-600">
              "Small acts of kindness create big changes."
            </p>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity:0,x:50 }}
          animate={{ opacity:1,x:0 }}
          className="flex justify-center"
        >
          <LoginForm />
        </motion.div>

      </div>

    </section>
  );
}

export default LoginPage;