"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import Link from "next/link";
import { Loader2, MapPin } from "lucide-react";

interface Ground {
  _id: string;
  name: string;
  location: string;
  city: string;
  pricePerHour: number;
  images: string[];
}

export default function GroundsPage() {
  const [grounds, setGrounds] = useState<Ground[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGrounds();
  }, []);

  const fetchGrounds = async () => {
    try {
      const res = await api.get("/grounds");
      setGrounds(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container py-10 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Explore Cricket Grounds</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {grounds.map((ground) => (
          <Link
            key={ground._id}
            href={`/grounds/${ground._id}`}
            className="group relative overflow-hidden rounded-lg border bg-background shadow-sm transition-all hover:shadow-md"
          >
            <div className="aspect-video w-full overflow-hidden bg-gray-200">
               {/* Placeholder image if none */}
              <img
                src={ground.images[0] || "/placeholder.jpg"}
                alt={ground.name}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-lg">{ground.name}</h3>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="mr-1 h-3 w-3" />
                {ground.city}, {ground.location}
              </div>
              <div className="font-medium">₹{ground.pricePerHour}/hr</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
