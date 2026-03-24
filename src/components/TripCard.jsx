import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RiskBadge from './RiskBadge';
import DeleteConfirmModal from './DeleteConfirmModal';
import { deleteTrip } from '../api/trips';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr + 'T00:00:00')
    .toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    .toUpperCase();
}

export default function TripCard({ trip, onDeleted }) {
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleEdit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/trips/${trip.id}/edit`);
  };

  const openDeleteModal = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTrip(trip.id);
      onDeleted?.(trip.id);
    } catch {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  return (
    <>
    <Link
      to={`/trips/${trip.id}`}
      className="block bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all duration-150"
    >
      {/* Airport route + badge */}
      <div className="flex items-start justify-between gap-2 mb-1">
        <p className="text-2xl font-black text-slate-900 font-mono tracking-tight leading-none">
          {trip.departureAirport}
          <span className="mx-2 text-slate-300 font-light">→</span>
          {trip.arrivalAirport}
        </p>
        {trip.riskLevel && <RiskBadge level={trip.riskLevel} variant="compact" />}
      </div>

      {trip.layoverAirports?.length > 0 && (
        <p className="text-xs text-slate-400 font-mono mt-1">
          via {trip.layoverAirports.join(' · ')}
        </p>
      )}

      <p className="text-[11px] font-semibold text-slate-400 tracking-widest mt-3">
        {formatDate(trip.departureDate)}
      </p>

      {trip.flightNumber?.length > 0 && (
        <p className="text-[11px] font-mono text-slate-400 mt-1">
          {trip.flightNumber.join(' / ')}
        </p>
      )}

      {/* Divider + actions */}
      <div className="border-t border-gray-100 mt-4 pt-3 flex items-center justify-between">
        <button
          onClick={handleEdit}
          className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 hover:text-blue-600 tracking-widest uppercase transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
          </svg>
          Edit
        </button>
        <button
          onClick={openDeleteModal}
          disabled={deleting}
          className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-40"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </button>
      </div>
    </Link>
    {showDeleteModal && (
      <DeleteConfirmModal
        deleting={deleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    )}
    </>
  );
}
