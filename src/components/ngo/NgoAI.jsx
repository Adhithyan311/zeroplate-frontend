import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Bot, ArrowRight } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";
import Button from "../common/Button";
import mascotSvg from "../../assets/images/zero-mascot.svg";

function NgoAI({
  suggestion = "High surplus alert! 180 cooked meals at Grand Palace Hotel will expire in 45 mins. 2 volunteers are nearby for instant dispatch.",
  onActionClick,
}) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-3 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Bot className="w-5 h-5 text-emerald-600" />
          <span>NGO AI Assistant</span>
        </CardTitle>

        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>AI Co-Pilot</span>
        </span>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col justify-between pt-2 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2 flex-1">
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 tracking-wide">
              Smart Rescue Optimization
            </span>
            <p className="text-xs text-slate-700 font-semibold leading-relaxed">
              "{suggestion}"
            </p>
          </div>

          <img
            src={mascotSvg}
            alt="AI Mascot"
            className="w-16 h-16 object-contain shrink-0 drop-shadow-xs"
          />
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-end">
          <Link to="/incoming-donations" onClick={onActionClick}>
            <Button
              variant="primary"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
            >
              Dispatch Volunteers Now
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default NgoAI;
