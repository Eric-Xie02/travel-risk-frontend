import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { getTripById, updateTrip } from '../api/trips';

function Tag({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 text-xs font-mono font-semibold px-2.5 py-1 rounded-full border border-slate-200">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="text-slate-400 hover:text-slate-700 leading-none ml-0.5"
      >
        ×
      </button>
    </span>
  );
}

const inputClass =
  'w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-shadow';

export default function EditTripPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    departureAirport: '',
    arrivalAirport: '',
    layoverAirports: [],
    departureDate: '',
    flightNumber: [],
  });
  const [layoverInput, setLayoverInput] = useState('');

  useEffect(() => {
    getTripById(id)
      .then(({ data }) => {
        setForm({
          departureAirport: data.departureAirport ?? '',
          arrivalAirport: data.arrivalAirport ?? '',
          layoverAirports: data.layoverAirports ?? [],
          departureDate: data.departureDate ?? '',
          flightNumber: data.flightNumber ?? [],
        });
      })
      .catch(() => setError('Failed to load trip.'))
      .finally(() => setFetching(false));
  }, [id]);

  const addLayover = () => {
    const val = layoverInput.trim().toUpperCase();
    if (val.length >= 2 && !form.layoverAirports.includes(val)) {
      setForm((f) => ({ ...f, layoverAirports: [...f.layoverAirports, val] }));
    }
    setLayoverInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await updateTrip(id, {
        departureAirport: form.departureAirport.toUpperCase(),
        arrivalAirport: form.arrivalAirport.toUpperCase(),
        layoverAirports: form.layoverAirports,
        departureDate: form.departureDate,
        flightNumber: form.flightNumber,
      });
      navigate(`/trips/${id}`);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to update trip. Please try again.');
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-32 text-sm text-slate-400">
          Loading trip...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-8 py-8 max-w-2xl">
        <div className="mb-6">
          <Link
            to={`/trips/${id}`}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Back to Trip
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">Edit Trip</h1>
        <p className="text-sm text-slate-500 mb-7">Update your itinerary details.</p>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-7">
          {error && (
            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Departure Airport <span className="font-normal normal-case text-slate-400">(IATA)</span>
                </label>
                <input
                  type="text"
                  value={form.departureAirport}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, departureAirport: e.target.value.toUpperCase() }))
                  }
                  required
                  maxLength={3}
                  placeholder="JFK"
                  className={`${inputClass} font-mono uppercase`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Arrival Airport <span className="font-normal normal-case text-slate-400">(IATA)</span>
                </label>
                <input
                  type="text"
                  value={form.arrivalAirport}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, arrivalAirport: e.target.value.toUpperCase() }))
                  }
                  required
                  maxLength={3}
                  placeholder="LHR"
                  className={`${inputClass} font-mono uppercase`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Layover Airports{' '}
                <span className="font-normal normal-case text-slate-400">(optional)</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={layoverInput}
                  onChange={(e) => setLayoverInput(e.target.value.toUpperCase())}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addLayover(); } }}
                  maxLength={3}
                  placeholder="FCO"
                  className={`flex-1 ${inputClass} font-mono uppercase`}
                />
                <button
                  type="button"
                  onClick={addLayover}
                  className="px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  Add
                </button>
              </div>
              {form.layoverAirports.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {form.layoverAirports.map((ap, i) => (
                    <Tag
                      key={i}
                      label={ap}
                      onRemove={() =>
                        setForm((f) => ({
                          ...f,
                          layoverAirports: f.layoverAirports.filter((_, j) => j !== i),
                        }))
                      }
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Departure Date
              </label>
              <input
                type="date"
                value={form.departureDate}
                onChange={(e) => setForm((f) => ({ ...f, departureDate: e.target.value }))}
                required
                className={inputClass}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Saving changes...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
