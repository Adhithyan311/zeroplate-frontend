import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  UserCheck,
  MapPin,
  Phone,
  ShieldCheck,
  Package,
  Clock3,
  FileText,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import DonationTracker from "../../components/donation/DonationTracker";

const sampleDonationDetails = {
  id: "DON-94021",
  title: "Veg Biryani & Curries",
  quantity: "3.5 kg • 20 Meals",
  category: "Veg Meals",
  createdAt: "09 Jun, 2025 • 05:45 PM",
  expiry: "10 Jun, 2025 • 02:00 AM",
  address: "Technopark Phase 3, Main Gate, Trivandrum",
  status: "Completed",
  donor: {
    name: "Adhithyan",
    phone: "+91 98765 43210",
  },
  ngo: {
    name: "Kerala Food Bank",
    contactPerson: "Dr. Anjali Nair",
    phone: "+91 94470 12345",
  },
  volunteer: {
    name: "Ramesh Kumar",
    vehicle: "Electric Hero EV (KL-01-CB-4091)",
    phone: "+91 98950 99887",
  },
  notes:
    "Packed in eco-friendly foil meal trays. Sealed and labeled.",
};

function DonationDetailsPage({ donation = sampleDonationDetails }) {
  return (
    <DashboardLayout role="donor" roleTag="Donor">
      <DashboardContainer maxWidth="max-w-6xl">
        {/* Back Button */}

        <div className="mb-8">
          <Link
            to="/donations"
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-slate-200
              bg-white
              px-4
              py-2
              text-sm
              font-semibold
              text-slate-600
              transition-all
              hover:border-emerald-300
              hover:text-emerald-600
              hover:shadow-md
            "
          >
            <ArrowLeft className="h-4 w-4" />
            Back to My Donations
          </Link>
        </div>

        {/* Hero */}

        <div
          className="
            relative
            overflow-hidden
            rounded-[32px]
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
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <Badge variant="success" dot>
                  {donation.status}
                </Badge>

                <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                  Donation ID • {donation.id}
                </span>
              </div>

              <h1 className="text-4xl font-black tracking-tight">
                {donation.title}
              </h1>

              <p className="mt-3 max-w-2xl text-sm text-emerald-50">
                Listed on {donation.createdAt}. Your donation has been
                safely processed through the ZeroPlate AI rescue
                network.
              </p>
            </div>

            <Link to="/tracking">
              <Button
                variant="secondary"
                size="lg"
                icon={ShieldCheck}
              >
                Live Tracking
              </Button>
            </Link>
          </div>
        </div>

        {/* Content */}

        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-3">
          {/* Left */}

          <div className="space-y-8 xl:col-span-2">
            <Card padding="lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-emerald-600" />
                  Food Specification
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Quantity
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-slate-900">
                      {donation.quantity}
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Category
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-slate-900">
                      {donation.category}
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
                    <div className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 text-amber-600" />

                      <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                        Best Before
                      </p>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-amber-800">
                      {donation.expiry}
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-600" />

                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Pickup Location
                      </p>
                    </div>

                    <p className="mt-2 font-semibold leading-6 text-slate-800">
                      {donation.address}
                    </p>
                  </div>
                </div>

                <div className="mt-8 rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
                      <FileText className="h-5 w-5 text-emerald-600" />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">
                        Donor Notes
                      </h4>

                      <p className="text-sm text-slate-500">
                        Additional packing information
                      </p>
                    </div>
                  </div>

                  <p className="leading-7 text-slate-600">
                    {donation.notes}
                  </p>
                </div>
              </CardContent>
            </Card>

            <DonationTracker donation={donation} />
          </div>

          {/* Sidebar */}

          <div className="space-y-6">
            <Card padding="lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-emerald-600" />
                  Recipient NGO
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-5 pt-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100">
                  <Building2 className="h-8 w-8 text-emerald-600" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {donation.ngo.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {donation.ngo.contactPerson}
                  </p>
                </div>

                <a
                  href={`tel:${donation.ngo.phone}`}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-slate-50
                    p-4
                    text-sm
                    font-semibold
                    text-emerald-600
                    transition
                    hover:bg-emerald-50
                  "
                >
                  <Phone className="h-4 w-4" />
                  {donation.ngo.phone}
                </a>
              </CardContent>
            </Card>

            <Card padding="lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-emerald-600" />
                  Assigned Volunteer
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-5 pt-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-100">
                  <UserCheck className="h-8 w-8 text-blue-600" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {donation.volunteer.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {donation.volunteer.vehicle}
                  </p>
                </div>

                <a
                  href={`tel:${donation.volunteer.phone}`}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-slate-50
                    p-4
                    text-sm
                    font-semibold
                    text-emerald-600
                    transition
                    hover:bg-emerald-50
                  "
                >
                  <Phone className="h-4 w-4" />
                  {donation.volunteer.phone}
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardContainer>
    </DashboardLayout>
  );
}

export default DonationDetailsPage;