"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  priceRange: string;
  image: string;
  description: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  index?: number;
}

export default function RestaurantCard({
  restaurant,
  index = 0,
}: RestaurantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      <Link href={`/restaurants/${restaurant.id}`}>
        <div className="relative h-48 w-full">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-800">
              {restaurant.name}
            </h3>
            <span className="text-orange-600 font-semibold">
              {restaurant.priceRange}
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine}</p>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-yellow-500">★</span>
            <span className="text-gray-700 font-medium">
              {restaurant.rating}
            </span>
          </div>
          <p className="text-gray-600 text-sm line-clamp-2">
            {restaurant.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

