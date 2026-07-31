import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Download,
  Plus,
  Building2,
  Eye,
  FileSpreadsheet,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import Table, {
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "../../components/common/Table";

const initialDonations = [
  {
    id: "DON-94021",
    food: "Veg Meals & Rice Packs",
    quantity: "3.5 kg • 20 Meals",
    ngo: "Kerala Food Bank",
    date: "09 Jun, 2025 • 06:30 PM",
    status: "Completed",
    category: "Veg",
  },
  {
    id: "DON-94022",
    food: "Fruits & Fresh Vegetables",
    quantity: "4.8 kg",
    ngo: "Hope Foundation",
    date: "01 Jun, 2025 • 11:20 AM",
    status: "Completed",
    category: "Produce",
  },
  {
    id: "DON-94023",
    food: "Cooked Dinner Meals",
    quantity: "5.2 kg • 25 Portions",
    ngo: "Care & Share NGO",
    date: "30 May, 2025 • 07:15 PM",
    status: "Completed",
    category: "Cooked",
  },
  {
    id: "DON-94024",
    food: "Assorted Bakery Items",
    quantity: "2.0 kg",
    ngo: "Helping Hands",
    date: "25 May, 2025 • 05:30 PM",
    status: "Completed",
    category: "Bakery",
  },
];

function DonationHistory({ donations = initialDonations }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredDonations = donations.filter((item) => {
    const matchesSearch =
      item.food.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ngo.toLowerCase().includes(searchTerm.toLowerCase());

    if (activeTab === "completed")
      return matchesSearch && item.status === "Completed";

    if (activeTab === "upcoming")
      return matchesSearch && item.status === "Upcoming";

    if (activeTab === "cancelled")
      return matchesSearch && item.status === "Cancelled";

    return matchesSearch;
  });

  return (
    <DashboardLayout role="donor" roleTag="Donor">
      <DashboardContainer>
        {/* Hero */}

        <div
          className="
            relative
            overflow-hidden
            rounded-[30px]
            border
            border-emerald-100
            bg-gradient-to-br
            from-emerald-500
            via-emerald-600
            to-teal-600
            p-8
            text-white
            shadow-xl
          "
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                Donation Management
              </span>

              <h1 className="mt-4 text-4xl font-black tracking-tight">
                My Donations
              </h1>

              <p className="mt-3 max-w-2xl text-sm text-emerald-50">
                Track every food donation, monitor delivery status,
                review previous contributions, and export your donation
                history.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="secondary"
                size="md"
                icon={Download}
                onClick={() =>
                  alert("CSV Statement Export Initiated")
                }
              >
                Export Report
              </Button>

              <Link to="/donate">
                <Button variant="primary" size="md" icon={Plus}>
                  New Donation
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Search & Filters */}

        <Card padding="lg" className="mt-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-3">
              {["all", "upcoming", "completed", "cancelled"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`
                      rounded-2xl
                      px-5
                      py-2.5
                      text-sm
                      font-semibold
                      capitalize
                      transition-all

                      ${
                        activeTab === tab
                          ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }
                    `}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Search food or NGO..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="
                  h-12
                  w-full
                  rounded-2xl
                  border
                  border-slate-200
                  bg-slate-50
                  pl-12
                  pr-4
                  text-sm
                  outline-none
                  transition-all
                  focus:border-emerald-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-emerald-100
                "
              />
            </div>
          </div>
        </Card>

        {/* Table */}

        <div className="mt-8">
          {filteredDonations.length === 0 ? (
            <EmptyState
              icon={FileSpreadsheet}
              title="No Donations Found"
              description="No donation records match your search or selected filter."
              buttonText="Create New Donation"
              onButtonClick={() =>
                (window.location.href = "/donate")
              }
            />
          ) : (
            <Card padding="none" className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Food Item</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>NGO Partner</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filteredDonations.map((item) => (
                    <TableRow
                      key={item.id}
                      className="transition-colors hover:bg-slate-50"
                    >
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <div
                            className="
                              flex
                              h-12
                              w-12
                              items-center
                              justify-center
                              rounded-2xl
                              bg-emerald-100
                              text-2xl
                            "
                          >
                            🍱
                          </div>

                          <div>
                            <h4 className="font-bold text-slate-900">
                              {item.food}
                            </h4>

                            <p className="mt-1 text-xs text-slate-500">
                              {item.id}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell className="font-semibold text-slate-700">
                        {item.quantity}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center gap-2 text-slate-600">
                          <Building2 className="h-4 w-4 text-emerald-600" />

                          <span className="font-medium">
                            {item.ngo}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="text-sm text-slate-500">
                        {item.date}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={
                            item.status === "Completed"
                              ? "success"
                              : item.status === "Upcoming"
                              ? "warning"
                              : "danger"
                          }
                          size="sm"
                        >
                          {item.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-right">
                        <Link to={`/donations/${item.id}`}>
                          <Button
                            variant="ghost"
                            size="sm"
                            icon={Eye}
                          >
                            Details
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}
        </div>
      </DashboardContainer>
    </DashboardLayout>
  );
}

export default DonationHistory;