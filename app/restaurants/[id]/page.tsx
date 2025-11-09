"use client";

import { use } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import BookingForm from "@/components/BookingForm";
import restaurantsData from "@/data/restaurants.json";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function RestaurantDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const restaurant = restaurantsData.find(
    (r) => r.id === parseInt(id as string)
  );

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Restaurant Not Found
          </h1>
          <a
            href="/restaurants"
            className="text-orange-600 hover:text-orange-700 font-semibold"
          >
            ← Back to Restaurants
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-96 w-full"
      >
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            {restaurant.name}
          </motion.h1>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <span className="text-yellow-400 text-xl">★</span>
            <span className="text-xl font-semibold">{restaurant.rating}</span>
            <span className="text-orange-300 font-semibold text-lg">
              {restaurant.priceRange}
            </span>
            <span className="text-lg">{restaurant.cuisine}</span>
          </motion.div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Restaurant Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                About
              </h2>
              <p className="text-gray-600 mb-6">{restaurant.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    📍 Address
                  </h3>
                  <p className="text-gray-600">{restaurant.address}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">📞 Phone</h3>
                  <p className="text-gray-600">{restaurant.phone}</p>
                </div>
                <div className="md:col-span-2">
                  <h3 className="font-semibold text-gray-800 mb-2">🕐 Hours</h3>
                  <p className="text-gray-600">{restaurant.hours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <BookingForm
              restaurantId={restaurant.id}
              restaurantName={restaurant.name}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

