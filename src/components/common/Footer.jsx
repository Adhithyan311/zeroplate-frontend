function Footer() {
  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              ZeroPlate AI 🌱
            </h2>

            <p className="mt-4 text-slate-400 leading-7 max-w-sm">
              Reducing food waste through intelligent food rescue,
              AI-powered matching, and community-driven redistribution.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400 text-sm">
              <li>
                <a
                  href="#home"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-emerald-400 transition-colors"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#features"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Features
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Connect
            </h3>

            <div className="space-y-3 text-sm text-slate-400">
              <p>support@zeroplate.ai</p>
              <p>Kochi, Kerala, India</p>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href="#"
                  className="hover:text-emerald-400 transition-colors"
                >
                  LinkedIn
                </a>

                <a
                  href="#"
                  className="hover:text-emerald-400 transition-colors"
                >
                  GitHub
                </a>

                <a
                  href="#"
                  className="hover:text-emerald-400 transition-colors"
                >
                  X
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">

          <p>
            © 2026 ZeroPlate AI. All rights reserved.
          </p>

          <p>
            Built with ❤️ for a Hunger-Free Future.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;