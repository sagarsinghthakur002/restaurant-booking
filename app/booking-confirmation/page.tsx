"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface BookingData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
  restaurantId: number;
  restaurantName: string;
}

export default function BookingConfirmationPage() {
  const [booking, setBooking] = useState<BookingData | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const bookingData = sessionStorage.getItem("booking");
      if (bookingData) {
        setBooking(JSON.parse(bookingData));
        // Clear the booking data after displaying
        sessionStorage.removeItem("booking");
      }
    }
  }, []);

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            No Booking Found
          </h1>
          <Link
            href="/restaurants"
            className="text-orange-600 hover:text-orange-700 font-semibold"
          >
            ← Back to Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full mx-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-center mb-6"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-gray-600">
            Your reservation has been successfully confirmed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="border-t border-b border-gray-200 py-6 mb-6"
        >
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                {booking.restaurantName}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Guest Name</p>
                <p className="font-semibold text-gray-800">{booking.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="font-semibold text-gray-800">{booking.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone</p>
                <p className="font-semibold text-gray-800">{booking.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Number of Guests</p>
                <p className="font-semibold text-gray-800">
                  {booking.guests} {parseInt(booking.guests) === 1 ? "Guest" : "Guests"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Date</p>
                <p className="font-semibold text-gray-800">
                  {new Date(booking.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Time</p>
                <p className="font-semibold text-gray-800">
                  {new Date(`2000-01-01T${booking.time}`).toLocaleTimeString(
                    "en-US",
                    {
                      hour: "numeric",
                      minute: "2-digit",
                    }
                  )}
                </p>
              </div>
            </div>
            {booking.specialRequests && (
              <div>
                <p className="text-sm text-gray-600 mb-1">Special Requests</p>
                <p className="font-semibold text-gray-800">
                  {booking.specialRequests}
                </p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center space-y-4"
        >
          <p className="text-gray-600 text-sm">
            A confirmation email has been sent to {booking.email}
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/restaurants"
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Book Another Table
            </Link>
            <Link
              href="/"
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

