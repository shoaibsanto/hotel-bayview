"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="text-center max-w-lg">
        {/* Animated Wave */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <span className="text-[10rem] md:text-[14rem] font-serif font-bold text-gray-200 leading-none select-none">
              404
            </span>
            {/* Wave decoration */}
            <svg
              className="absolute bottom-4 left-0 w-full"
              viewBox="0 0 400 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M0 15 Q50 5, 100 15 T200 15 T300 15 T400 15"
                stroke="rgb(245 158 11)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.3 }}
              />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Lost at Sea?
          </h1>
          <p className="text-gray-500 leading-relaxed mb-8">
            The page you&apos;re looking for seems to have drifted away.
            Don&apos;t worry — let us help you navigate back to shore.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              render={<Link href="/" />}
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white border-amber-600 px-8"
            >
              <Home className="size-4 mr-2" />
              Back to Home
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.history.back()}
              className="px-8"
            >
              <ArrowLeft className="size-4 mr-2" />
              Go Back
            </Button>
          </div>
        </motion.div>

        {/* Decorative ocean elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16"
        >
          <svg
            viewBox="0 0 600 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-md mx-auto"
          >
            <motion.path
              d="M0 30 Q75 10, 150 30 T300 30 T450 30 T600 30"
              stroke="rgb(245 158 11)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1 }}
            />
            <motion.path
              d="M0 45 Q75 25, 150 45 T300 45 T450 45 T600 45"
              stroke="rgb(245 158 11)"
              strokeWidth="1.5"
              fill="none"
              opacity={0.5}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 1.3 }}
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
