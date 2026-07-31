import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Clock, MapPin } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultDonations = [
  {
    id: "DON-101",
    title: "180 Cooked Buffet Meals",
    donor: "Grand Palace Hotel",
    pickupLocation: "Marine Drive, Kochi",
    expiresIn: "Expires in 45 mins",
    quantity: "180 Packs",
    priority: "High Priority",
    priorityLevel: "high",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "DON-102",
    title: "Fresh Fruit Crates (50 kg)",
    donor: "Metro Supermarket",
    pickupLocation: "Palarivattom, Kochi",
    expiresIn: "Expires in 2 hrs",
    quantity: "50 kg",
    priority: "Medium Priority",
    priorityLevel: "medium",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "DON-103",
    title: "Assorted Bakery Bread (60 Packs)",
    donor: "Bakehouse Pastries",
    pickupLocation: "Panampilly Nagar, Kochi",
    expiresIn: "Expires in 3 hrs",
    quantity: "60 Packs",
    priority: "Medium Priority",
    priorityLevel: "medium",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=120&q=80",
  },
];

function IncomingDonationsPreview({ donations = defaultDonations }) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-4 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900">
          Incoming Donations
        </CardTitle>

        <Link
          to="/incoming-donations"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 space-y-3.5 pt-1">
        {donations.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ x: 2 }}
            className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-slate-100/60 transition-colors"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-xs border border-slate-200/60"
              />

              <div>
                <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Donor: <span className="text-slate-800 font-semibold">{item.donor}</span> • {item.quantity}
                </p>
              </div>
            </div>

            <span
              className={`text-[11px] font-bold px-3 py-1 rounded-full border whitespace-nowrap shrink-0 ${
                item.priorityLevel === "high"
                  ? "bg-rose-100/80 text-rose-700 border-rose-200"
                  : "bg-amber-100/80 text-amber-800 border-amber-200"
              }`}
            >
              {item.priority}
            </span>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}

export default IncomingDonationsPreview;
