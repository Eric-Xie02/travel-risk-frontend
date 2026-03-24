import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import TripCard from "../components/TripCard";
import { getUserTrips } from "../api/trips";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserTrips()
      .then(({ data }) => setTrips(data))
      .catch(() => setError("Failed to load trips."))
      .finally(() => setLoading(false));
  }, []);

  const handleDeleted = (id) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <Layout>
      <div className="px-8 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              My Itineraries
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Welcome back,{" "}
              <span className="font-semibold text-slate-700">
                {user?.username}
              </span>
              . Manage your upcoming trips.
            </p>
          </div>
          <Link
            to="/trips/new"
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-colors shadow-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            New Trip
          </Link>
        </div>

        {/* States */}
        {loading && (
          <div className="text-sm text-slate-400 py-20 text-center">
            Loading your itineraries...
          </div>
        )}

        {error && (
          <div className="text-sm text-red-500 py-20 text-center">{error}</div>
        )}

        {!loading && !error && trips.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-5">
              <svg
                className="w-8 h-8 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-slate-700">
              No trips yet
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xs">
              Create your first trip to receive a geopolitical risk assessment
              based on US State Department advisories.
            </p>
            <Link
              to="/trips/new"
              className="inline-flex items-center gap-2 mt-6 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-700 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              Create Your First Trip
            </Link>
          </div>
        )}

        {!loading && !error && trips.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} onDeleted={handleDeleted} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
