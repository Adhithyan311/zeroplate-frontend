import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Navigation, MapPin, Clock, Bike, ArrowRight, ChevronRight } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";
import Button from "../common/Button";

const defaultRoute = {
  currentStop: "Kerala Food Bank (Pickup)",
  currentAddress: "MG Road, North End, Kochi",
  nextStop: "Community Center (Drop-off)",
  nextAddress: "Kadavanthra, Kochi, Kerala",
  eta: "22 min",
  distanceRemaining: "6.2 km",
  vehicle: "Electric Scooter",
  status: "On the Way",
  trafficStatus: "Light Traffic",
  stopsCompleted: 1,
  totalStops: 2,
};

function RouteCard({ route = defaultRoute, onNavigate }) {
  const activeRoute = { ...defaultRoute, ...route };

  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-emerald-600" />
              <span>Today's Route</span>
            </CardTitle>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Follow the best route and complete your mission.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {activeRoute.status}
            </span>
            <Link
              to="/navigation"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline ml-1"
            >
              <span>View Route</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 pt-2">
        {/* Interactive Mini Map Visual Placeholder */}
        <div className="relative w-full h-44 rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group">
          {/* Simulated Map Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />

          {/* Styled SVG Route Vector */}
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>

            {/* Road network background lines */}
            <path d="M 20 130 C 80 60, 160 120, 240 70 C 300 30, 380 90, 440 60" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
            
            {/* Active Route path line */}
            <path
              d="M 40 120 C 100 65, 170 115, 230 65 C 280 25, 350 85, 410 55"
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="6 4"
            />
          </svg>

          {/* Map Pins */}
          <div className="absolute top-8 left-8 flex items-center gap-1 bg-emerald-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-md">
            <MapPin className="w-3 h-3 text-white" />
            <span>Pickup</span>
          </div>

          <div className="absolute bottom-6 right-10 flex items-center gap-1 bg-sky-600 text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-md">
            <Navigation className="w-3 h-3 text-white animate-bounce" />
            <span>Dropoff</span>
          </div>
        </div>

        {/* Current & Next Stop Stepper */}
        <div className="space-y-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </div>
              <div className="w-0.5 h-6 bg-emerald-300 my-0.5" />
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-emerald-700">Pickup Location</span>
                <span className="text-[10px] text-slate-400 font-medium">09:30 AM</span>
              </div>
              <h5 className="text-xs font-bold text-slate-900">{activeRoute.currentStop}</h5>
              <p className="text-[11px] text-slate-500">{activeRoute.currentAddress}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
              2
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-sky-700">Drop-off Location</span>
                <span className="text-[10px] text-slate-400 font-medium">10:15 AM</span>
              </div>
              <h5 className="text-xs font-bold text-slate-900">{activeRoute.nextStop}</h5>
              <p className="text-[11px] text-slate-500">{activeRoute.nextAddress}</p>
            </div>
          </div>
        </div>

        {/* Route Overview Metrics Bar */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-4 text-xs">
            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Distance</span>
              <span className="text-slate-900 font-extrabold">{activeRoute.distanceRemaining}</span>
            </div>

            <div className="h-6 w-[1px] bg-slate-200" />

            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">ETA</span>
              <span className="text-emerald-700 font-extrabold">{activeRoute.eta}</span>
            </div>

            <div className="h-6 w-[1px] bg-slate-200" />

            <div>
              <span className="text-slate-400 text-[10px] uppercase font-bold block">Stops</span>
              <span className="text-slate-900 font-extrabold">{activeRoute.stopsCompleted}/{activeRoute.totalStops}</span>
            </div>
          </div>

          <Link to="/navigation" onClick={onNavigate}>
            <Button
              variant="primary"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
            >
              Navigate
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default RouteCard;
