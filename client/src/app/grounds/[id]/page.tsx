"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { Loader2 } from "lucide-react";

interface Ground {
  _id: string;
  name: string;
  location: string;
  city: string;
  pricePerHour: number;
  description: string;
  facilities: string[];
  images: string[];
}

export default function GroundDetailsPage() {
  const params = useParams();
  const { id } = params;
  const [ground, setGround] = useState<Ground | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchGround();
  }, [id]);

  const fetchGround = async () => {
    try {
      const res = await api.get(`/grounds/${id}`);
      setGround(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader2 className="animate-spin mx-auto mt-20" />;

  if (!ground) return <div className="text-center mt-20">Ground not found</div>;

  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="aspect-video w-full bg-gray-200 rounded-lg overflow-hidden">
             {/* Placeholder */}
             <div className="w-full h-full bg-slate-300"></div>
          </div>
          <h1 className="text-3xl font-bold">{ground.name}</h1>
          <p className="text-gray-600">{ground.location}, {ground.city}</p>
          <div className="font-semibold text-lg">₹{ground.pricePerHour} / hour</div>
          <p className="text-gray-700 leading-relaxed">{ground.description}</p>
          
          <div className="py-4">
            <h3 className="font-semibold mb-2">Facilities</h3>
            <div className="flex flex-wrap gap-2">
              {ground.facilities.map((facility, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  {facility}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-6 border rounded-xl shadow-lg h-fit sticky top-20">
          <h2 className="text-xl font-bold mb-4">Book Slot</h2>
          {/* Booking Form Component Placeholder */}
          <div className="space-y-4">
             <div className="p-2 border rounded">Select Date</div>
             <div className="p-2 border rounded">Select Time Slot</div>
             <button className="w-full bg-black text-white py-3 rounded-lg font-medium hover:opacity-90 transition">
               Request Booking
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
