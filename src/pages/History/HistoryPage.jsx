import DashboardLayout from "../../layouts/DashboardLayout";

function HistoryPage() {
  const activities = [
    {
      icon: "🍱",
      title: "Donated 30 meals",
      time: "Today",
      color: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: "🏆",
      title: "Earned Food Hero Badge",
      time: "Yesterday",
      color: "bg-blue-50 border-blue-100",
    },
    {
      icon: "🎁",
      title: "Redeemed Reward",
      time: "Last week",
      color: "bg-orange-50 border-orange-100",
    },
  ];

  return (
    <DashboardLayout>
      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          shadow-sm
          p-10
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between">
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
              "
            >
              Recent Activities
            </span>

            <h1
              className="
                mt-3
                text-5xl
                font-black
                text-slate-900
              "
            >
              📜 Activity History
            </h1>

            <p className="mt-2 text-gray-500">
              Track your recent donations, rewards and achievements.
            </p>
          </div>
        </div>

        {/* Activity List */}
        <div className="mt-8 space-y-4">
          {activities.map((activity, index) => (
            <div
              key={index}
              className={`
                ${activity.color}
                border
                rounded-2xl
                p-5
                transition-all
                duration-300
                hover:shadow-md
              `}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                      bg-white
                      shadow-sm
                      text-xl
                    "
                  >
                    {activity.icon}
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {activity.time}
                    </p>
                  </div>
                </div>

                <span
                  className="
                    text-lg
                    text-gray-300
                  "
                >
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default HistoryPage;