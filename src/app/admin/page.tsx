"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  BedDouble,
  Users,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface DashboardStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  totalRooms: number;
  totalCustomers: number;
  unreadMessages: number;
  recentBookings: Array<{
    id: string;
    bookingId: string;
    name: string;
    email: string;
    roomType: string;
    checkIn: string;
    checkOut: string;
    status: string;
    createdAt: string;
  }>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c4a6e]" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12 text-gray-500">
        Failed to load dashboard data.
      </div>
    );
  }

  const statCards = [
    { label: "Total Bookings", value: stats.totalBookings, icon: CalendarCheck, color: "bg-blue-500" },
    { label: "Pending", value: stats.pendingBookings, icon: Clock, color: "bg-amber-500" },
    { label: "Confirmed", value: stats.confirmedBookings, icon: CheckCircle, color: "bg-green-500" },
    { label: "Cancelled", value: stats.cancelledBookings, icon: XCircle, color: "bg-red-500" },
    { label: "Total Rooms", value: stats.totalRooms, icon: BedDouble, color: "bg-[#0c4a6e]" },
    { label: "Customers", value: stats.totalCustomers, icon: Users, color: "bg-purple-500" },
    { label: "Unread Messages", value: stats.unreadMessages, icon: MessageSquare, color: "bg-orange-500" },
    { label: "Completed", value: stats.completedBookings, icon: TrendingUp, color: "bg-teal-500" },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-amber-100 text-amber-700",
      confirmed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
      completed: "bg-blue-100 text-blue-700",
    };
    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back to BayView Admin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${card.color} text-white`}>
                <card.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                <p className="text-xs text-gray-500">{card.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Recent Bookings</h2>
          <Link
            href="/admin/bookings"
            className="text-sm text-[#0c4a6e] hover:underline font-medium"
          >
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Booking ID</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Guest</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Room</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Check-in</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Check-out</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentBookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-400">No bookings yet.</td>
                </tr>
              ) : (
                stats.recentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-6 py-3 text-sm font-mono text-[#0c4a6e]">{booking.bookingId}</td>
                    <td className="px-6 py-3">
                      <p className="text-sm font-medium text-gray-900">{booking.name}</p>
                      <p className="text-xs text-gray-500">{booking.email}</p>
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-700">{booking.roomType}</td>
                    <td className="px-6 py-3 text-sm text-gray-700">{new Date(booking.checkIn).toLocaleDateString()}</td>
                    <td className="px-6 py-3 text-sm text-gray-700">{new Date(booking.checkOut).toLocaleDateString()}</td>
                    <td className="px-6 py-3">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
