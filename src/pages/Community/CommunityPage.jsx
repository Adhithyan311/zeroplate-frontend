import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Plus, TrendingUp } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, { CardHeader, CardTitle, CardContent } from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";

const defaultPosts = [
  {
    id: 1,
    author: "Hope Foundation",
    role: "Verified NGO",
    avatar: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=120&q=80",
    time: "2 hours ago",
    content: "Thanks to all donors who made today's food distribution possible! We successfully served 120 warm meals to local shelter homes.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    likes: 125,
    comments: 12,
    category: "NGO Stories",
  },
  {
    id: 2,
    author: "Ramesh Kumar",
    role: "Volunteer Rescuer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    time: "5 hours ago",
    content: "Picked up 18 kg of fresh food from Food Court and delivered to Care & Share NGO. Amazing community teamwork today!",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    likes: 98,
    comments: 6,
    category: "Volunteer Stories",
  },
];

const trendingCampaigns = [
  { title: "Feed the Needy", target: "500 Donors", icon: "🍱" },
  { title: "Zero Hunger Drive", target: "1,200 kg Food", icon: "🌱" },
  { title: "Food For All", target: "8 NGO Partners", icon: "🤝" },
];

function CommunityPage({ posts = defaultPosts, role = "volunteer" }) {
  const [filter, setFilter] = useState("All Posts");
  const [likedPosts, setLikedPosts] = useState({});

  const toggleLike = (id) => {
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <DashboardLayout role={role} roleTag={`${role.charAt(0).toUpperCase() + role.slice(1)} Portal`}>
      <DashboardContainer maxWidth="max-w-7xl">
        <div className="space-y-6 py-2">
          {/* Header Bar with Solid Primary Create Post CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Community
              </h1>
              <p className="text-sm text-slate-500 mt-1 font-medium">
                Connect, share, and inspire others through meal rescue impact stories.
              </p>
            </div>

            <Button variant="primary" size="md" icon={Plus} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 px-5 rounded-xl transition shadow-xs shrink-0 self-start sm:self-auto">
              Create Post
            </Button>
          </div>

          {/* Filter Pills Tab-Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {["All Posts", "NGO Stories", "Volunteer Stories", "Impact Stories"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  filter === cat
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 2 Column Main Feed Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Main Feed (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              {posts.map((post) => {
                const isLiked = likedPosts[post.id];

                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                    className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all"
                  >
                    {/* Author Header */}
                    <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
                      <div className="flex items-center gap-3">
                        <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover shrink-0" />
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900 leading-tight">{post.author}</h4>
                          <span className="text-xs text-slate-400 font-medium">{post.role} • {post.time}</span>
                        </div>
                      </div>
                      <Badge variant="emerald" size="sm" className="bg-emerald-50 text-emerald-800 border-emerald-200/70">{post.category}</Badge>
                    </div>

                    {/* Post Content */}
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium mb-4">{post.content}</p>

                    {post.image && (
                      <img src={post.image} alt="Community Post" className="w-full max-h-80 rounded-2xl object-cover mb-4 border border-slate-100" />
                    )}

                    {/* Action Bar */}
                    <div className="flex items-center gap-6 pt-3 border-t border-slate-100 text-xs font-bold text-slate-500">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center gap-1.5 transition cursor-pointer ${isLiked ? "text-rose-600 font-extrabold" : "hover:text-slate-900"}`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? "fill-rose-600 text-rose-600" : ""}`} />
                        <span>{post.likes + (isLiked ? 1 : 0)} Likes</span>
                      </button>

                      <button className="flex items-center gap-1.5 hover:text-slate-900 transition cursor-pointer">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments} Comments</span>
                      </button>

                      <button className="flex items-center gap-1.5 hover:text-slate-900 transition cursor-pointer">
                        <Share2 className="w-4 h-4" />
                        <span>Share</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Sidebar Trending Campaigns (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-white border border-slate-200/80 shadow-xs rounded-2xl p-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                    <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Trending Campaigns</span>
                  </div>
                  <button className="text-xs font-extrabold text-emerald-600 hover:underline cursor-pointer">View All</button>
                </div>

                <div className="space-y-3">
                  {trendingCampaigns.map((camp, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70 hover:border-emerald-300 transition">
                      <span className="text-2xl shrink-0">{camp.icon}</span>
                      <div>
                        <h5 className="text-xs font-extrabold text-slate-900">{camp.title}</h5>
                        <span className="text-[11px] text-slate-400 font-medium">{camp.target}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </DashboardContainer>
    </DashboardLayout>
  );
}

export default CommunityPage;
