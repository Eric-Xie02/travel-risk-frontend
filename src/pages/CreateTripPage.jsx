import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { createTrip, createTripFromFlights } from '../api/trips';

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

export default function CreateTripPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('manual');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [manual, setManual] = useState({
    departureAirport: '',
    arrivalAirport: '',
    layoverAirports: [],
    departureDate: '',
  });
  const [layoverInput, setLayoverInput] = useState('');

  const [flightForm, setFlightForm] = useState({ flightNumbers: [], departureDate: '' });
  const [flightInput, setFlightInput] = useState('');

  const addLayover = () => {
    const val = layoverInput.trim().toUpperCase();
    if (val.length >= 2 && !manual.layoverAirports.includes(val)) {
      setManual((m) => ({ ...m, layoverAirports: [...m.layoverAirports, val] }));
    }
    setLayoverInput('');
  };

  const addFlight = () => {
    const val = flightInput.trim().toUpperCase();
    if (val && !flightForm.flightNumbers.includes(val)) {
      setFlightForm((f) => ({ ...f, flightNumbers: [...f.flightNumbers, val] }));
    }
    setFlightInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'flight' && flightForm.flightNumbers.length === 0) {
      setError('Add at least one flight number.');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'manual') {
        const { data } = await createTrip({
          departureAirport: manual.departureAirport.toUpperCase(),
          arrivalAirport: manual.arrivalAirport.toUpperCase(),
          layoverAirports: manual.layoverAirports,
          departureDate: manual.departureDate,
        });
        navigate(`/trips/${data.id}`);
      } else {
        const { data } = await createTripFromFlights({
          flightNumbers: flightForm.flightNumbers,
          departureDate: flightForm.departureDate,
        });
        navigate(`/trips/${data.id}`);
      }
    } catch (err) {
      console.error('Create trip error:', err.response?.status, err.response?.data, err.message);
      setError(err.response?.data?.message ?? err.response?.data?.error ?? `Failed to create trip. (${err.response?.status ?? err.message})`);
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="px-8 py-8 max-w-2xl">
        <div className="mb-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Back to Dashboard
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1">New Trip</h1>
        <p className="text-sm text-slate-500 mb-7">
          Enter your itinerary to receive a geopolitical risk assessment.
        </p>

        {/* Mode toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6 w-fit">
          <button
            type="button"
            onClick={() => { setMode('manual'); setError(''); }}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              mode === 'manual' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Manual Entry
          </button>
          <button
            type="button"
            onClick={() => { setMode('flight'); setError(''); }}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              mode === 'flight' ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            From Flight Numbers
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-7">
          {error && (
            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'manual' ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Departure Airport <span className="font-normal normal-case text-slate-400">(IATA)</span>
                    </label>
                    <input
                      type="text"
                      value={manual.departureAirport}
                      onChange={(e) =>
                        setManual((m) => ({ ...m, departureAirport: e.target.value.toUpperCase() }))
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
                      value={manual.arrivalAirport}
                      onChange={(e) =>
                        setManual((m) => ({ ...m, arrivalAirport: e.target.value.toUpperCase() }))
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
                  {manual.layoverAirports.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2.5">
                      {manual.layoverAirports.map((ap, i) => (
                        <Tag
                          key={i}
                          label={ap}
                          onRemove={() =>
                            setManual((m) => ({
                              ...m,
                              layoverAirports: m.layoverAirports.filter((_, j) => j !== i),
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
                    value={manual.departureDate}
                    onChange={(e) => setManual((m) => ({ ...m, departureDate: e.target.value }))}
                    required
                    className={inputClass}
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Flight Numbers{' '}
                    <span className="font-normal normal-case text-slate-400">(IATA, e.g. AA100)</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={flightInput}
                      onChange={(e) => setFlightInput(e.target.value.toUpperCase())}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addFlight(); } }}
                      placeholder="AA100"
                      className={`flex-1 ${inputClass} font-mono uppercase`}
                    />
                    <button
                      type="button"
                      onClick={addFlight}
                      className="px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  {flightForm.flightNumbers.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2.5">
                      {flightForm.flightNumbers.map((fn, i) => (
                        <Tag
                          key={i}
                          label={fn}
                          onRemove={() =>
                            setFlightForm((f) => ({
                              ...f,
                              flightNumbers: f.flightNumbers.filter((_, j) => j !== i),
                            }))
                          }
                        />
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-slate-400 mt-2">
                    Add each flight in your itinerary. Airports will be resolved automatically.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Departure Date
                  </label>
                  <input
                    type="date"
                    value={flightForm.departureDate}
                    onChange={(e) => setFlightForm((f) => ({ ...f, departureDate: e.target.value }))}
                    required
                    className={inputClass}
                  />
                </div>
              </>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Creating trip...' : 'Create Trip'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
