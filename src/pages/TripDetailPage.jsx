import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import RiskBadge from '../components/RiskBadge';
import NewsCard from '../components/NewsCard';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { getTripById, deleteTrip } from '../api/trips';
import { getTripNews } from '../api/news';

// ─── Helpers ──────────────────────────────────────────────────────────────────

const AIRPORT_CITIES = {
  JFK: 'New York', LGA: 'New York', EWR: 'Newark', LAX: 'Los Angeles',
  ORD: 'Chicago', ATL: 'Atlanta', DFW: 'Dallas', DEN: 'Denver',
  SFO: 'San Francisco', SEA: 'Seattle', MIA: 'Miami', BOS: 'Boston',
  IAD: 'Washington D.C.', DCA: 'Washington D.C.', PHX: 'Phoenix',
  LHR: 'London', LGW: 'London', CDG: 'Paris', AMS: 'Amsterdam',
  FRA: 'Frankfurt', MUC: 'Munich', MAD: 'Madrid', BCN: 'Barcelona',
  FCO: 'Rome', MXP: 'Milan', ZRH: 'Zurich', VIE: 'Vienna',
  NRT: 'Tokyo', HND: 'Tokyo', ICN: 'Seoul', HKG: 'Hong Kong',
  SIN: 'Singapore', BKK: 'Bangkok', DEL: 'New Delhi', BOM: 'Mumbai',
  PEK: 'Beijing', PVG: 'Shanghai', CAN: 'Guangzhou', DXB: 'Dubai',
  AUH: 'Abu Dhabi', DOH: 'Doha', CAI: 'Cairo', JNB: 'Johannesburg',
  SYD: 'Sydney', MEL: 'Melbourne', YYZ: 'Toronto', YVR: 'Vancouver',
  GRU: 'São Paulo', EZE: 'Buenos Aires', MEX: 'Mexico City',
};

function getCity(iata) {
  return AIRPORT_CITIES[iata?.toUpperCase()] ?? null;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

const LEVEL_FLAG_MAP = {
  'united states': '🇺🇸', 'usa': '🇺🇸', 'us': '🇺🇸',
  'united kingdom': '🇬🇧', 'uk': '🇬🇧', 'great britain': '🇬🇧', 'gb': '🇬🇧',
  'france': '🇫🇷', 'fr': '🇫🇷',
  'germany': '🇩🇪', 'de': '🇩🇪',
  'italy': '🇮🇹', 'it': '🇮🇹',
  'spain': '🇪🇸', 'es': '🇪🇸',
  'canada': '🇨🇦', 'ca': '🇨🇦',
  'australia': '🇦🇺', 'au': '🇦🇺',
  'japan': '🇯🇵', 'jp': '🇯🇵',
  'china': '🇨🇳', 'cn': '🇨🇳',
  'south korea': '🇰🇷', 'kr': '🇰🇷',
  'india': '🇮🇳', 'in': '🇮🇳',
  'brazil': '🇧🇷', 'br': '🇧🇷',
  'mexico': '🇲🇽', 'mx': '🇲🇽',
  'russia': '🇷🇺', 'ru': '🇷🇺',
  'ukraine': '🇺🇦', 'ua': '🇺🇦',
  'israel': '🇮🇱', 'il': '🇮🇱',
  'iran': '🇮🇷', 'ir': '🇮🇷',
  'uae': '🇦🇪', 'united arab emirates': '🇦🇪', 'ae': '🇦🇪',
  'saudi arabia': '🇸🇦', 'sa': '🇸🇦',
  'qatar': '🇶🇦', 'qa': '🇶🇦',
  'egypt': '🇪🇬', 'eg': '🇪🇬',
  'turkey': '🇹🇷', 'tr': '🇹🇷',
  'nigeria': '🇳🇬', 'ng': '🇳🇬',
  'south africa': '🇿🇦', 'za': '🇿🇦',
  'netherlands': '🇳🇱', 'nl': '🇳🇱',
  'switzerland': '🇨🇭', 'ch': '🇨🇭',
  'austria': '🇦🇹', 'at': '🇦🇹',
  'singapore': '🇸🇬', 'sg': '🇸🇬',
  'thailand': '🇹🇭', 'th': '🇹🇭',
  'vietnam': '🇻🇳', 'vn': '🇻🇳',
  'indonesia': '🇮🇩', 'id': '🇮🇩',
  'philippines': '🇵🇭', 'ph': '🇵🇭',
  'pakistan': '🇵🇰', 'pk': '🇵🇰',
  'afghanistan': '🇦🇫', 'af': '🇦🇫',
  'iraq': '🇮🇶', 'iq': '🇮🇶',
  'syria': '🇸🇾', 'sy': '🇸🇾',
  'yemen': '🇾🇪', 'ye': '🇾🇪',
  'somalia': '🇸🇴', 'so': '🇸🇴',
  'libya': '🇱🇾', 'ly': '🇱🇾',
  'sudan': '🇸🇩', 'sd': '🇸🇩',
  'portugal': '🇵🇹', 'pt': '🇵🇹',
  'greece': '🇬🇷', 'gr': '🇬🇷',
  'sweden': '🇸🇪', 'se': '🇸🇪',
  'norway': '🇳🇴', 'no': '🇳🇴',
  'denmark': '🇩🇰', 'dk': '🇩🇰',
  'finland': '🇫🇮', 'fi': '🇫🇮',
  'poland': '🇵🇱', 'pl': '🇵🇱',
  'belgium': '🇧🇪', 'be': '🇧🇪',
  'new zealand': '🇳🇿', 'nz': '🇳🇿',
  'argentina': '🇦🇷', 'ar': '🇦🇷',
  'colombia': '🇨🇴', 'co': '🇨🇴',
  'chile': '🇨🇱', 'cl': '🇨🇱',
  'morocco': '🇲🇦', 'ma': '🇲🇦',
  'kenya': '🇰🇪', 'ke': '🇰🇪',
  'ethiopia': '🇪🇹', 'et': '🇪🇹',
  'malaysia': '🇲🇾', 'my': '🇲🇾',
  'hong kong': '🇭🇰', 'hk': '🇭🇰',
  'taiwan': '🇹🇼', 'tw': '🇹🇼',
  'jordan': '🇯🇴', 'jo': '🇯🇴',
  'kuwait': '🇰🇼', 'kw': '🇰🇼',
  'bahrain': '🇧🇭', 'bh': '🇧🇭',
  'oman': '🇴🇲', 'om': '🇴🇲',
};

function getFlag(name) {
  return LEVEL_FLAG_MAP[name?.toLowerCase()] ?? '🌍';
}

const LEVEL_NUMS = {
  1: 'LEVEL_1_NORMAL',
  2: 'LEVEL_2_CAUTION',
  3: 'LEVEL_3_RECONSIDER',
  4: 'LEVEL_4_DO_NOT_TRAVEL',
};

function parseFactorPairs(factors) {
  const pairs = [];
  for (let i = 0; i + 1 < factors.length; i += 2) {
    const country = factors[i];
    const levelNum = parseInt(factors[i + 1]);
    const riskLevel = LEVEL_NUMS[levelNum] ?? null;
    const role =
      i === 0 ? 'Origin Risk Assessment'
      : i + 2 >= factors.length ? 'Destination Risk Assessment'
      : 'Transit Risk Assessment';
    pairs.push({ country, riskLevel, role, flag: getFlag(country) });
  }
  return pairs;
}

// ─── Risk Gauge (SVG donut) ────────────────────────────────────────────────────

const GAUGE_COLORS = {
  LEVEL_1_NORMAL: '#10b981',
  LEVEL_2_CAUTION: '#f59e0b',
  LEVEL_3_RECONSIDER: '#f97316',
  LEVEL_4_DO_NOT_TRAVEL: '#ef4444',
};

function RiskGauge({ score, level }) {
  const displayScore = Math.max(0, score ?? 0);
  const pct = displayScore;
  const color = GAUGE_COLORS[level] ?? '#cbd5e1';
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className="relative w-24 h-24">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={r} fill="none" stroke="#f1f5f9" strokeWidth="9" />
        <circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-black text-slate-800 leading-none">
          {score != null ? displayScore : '—'}
        </span>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function TripDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsLoading, setNewsLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    getTripById(id)
      .then(({ data }) => setTrip(data))
      .catch((err) => {
        const status = err.response?.status;
        if (status === 403) {
          setError("You don't have permission to view this trip.");
        } else if (status === 404) {
          setError('This trip does not exist.');
        } else {
          setError('Failed to load trip.');
        }
      })
      .finally(() => setLoading(false));

    getTripNews(id)
      .then(({ data }) => setNews(data))
      .catch((err) => console.error('News fetch error:', err.response?.status, err.response?.data, err.message))
      .finally(() => setNewsLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTrip(id);
      navigate('/dashboard');
    } catch {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-32 text-sm text-slate-400">
          Loading trip...
        </div>
      </Layout>
    );
  }

  if (error || !trip) {
    return (
      <Layout>
        <div className="px-8 py-8">
          <Link to="/dashboard" className="text-sm text-blue-600 hover:underline">
            ← Back to Dashboard
          </Link>
          <p className="text-sm text-red-500 mt-8">{error || 'Trip not found.'}</p>
        </div>
      </Layout>
    );
  }

  const parsedFactors = parseFactorPairs(trip.factors ?? []);

  const depCity = getCity(trip.departureAirport);
  const arrCity = getCity(trip.arrivalAirport);

  return (
    <Layout>
      <div className="px-8 py-8 max-w-5xl">
        {/* Nav row */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Back to Dashboard
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to={`/trips/${trip.id}/edit`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
              </svg>
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteModal(true)}
              disabled={deleting}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
              </svg>
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>

        {/* Main info card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-5">
          {/* Top meta row */}
          <div className="grid grid-cols-3 gap-6 pb-7 border-b border-gray-100 mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-2">
                Departure Date
              </p>
              <p className="text-lg font-bold text-slate-800">{formatDate(trip.departureDate)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-2">
                Flight Operators
              </p>
              <p className="text-lg font-bold text-slate-800 font-mono">
                {trip.flightNumber?.length > 0 ? trip.flightNumber.join(' / ') : '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-2">
                US Advisory Level
              </p>
              {trip.riskLevel ? (
                <RiskGauge score={trip.riskScore} level={trip.riskLevel} />
              ) : (
                <p className="text-slate-400 text-sm">Not assessed</p>
              )}
            </div>
          </div>

          {/* Airport route display */}
          <div className="flex items-center gap-4 mb-6">
            {/* Departure */}
            <div className="min-w-0">
              <p className="text-7xl font-black text-slate-900 leading-none font-mono tracking-tighter">
                {trip.departureAirport}
              </p>
              {depCity && (
                <p className="text-sm text-slate-500 mt-2">{depCity}</p>
              )}
            </div>

            {/* Connector */}
            <div className="flex-1 flex flex-col items-center gap-2 px-2">
              <div className="flex items-center w-full gap-2">
                <div className="flex-1 border-t-2 border-dashed border-slate-200" />
                <svg
                  className="w-6 h-6 text-slate-400 shrink-0"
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
                <div className="flex-1 border-t-2 border-dashed border-slate-200" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 text-center">
                {trip.layoverAirports?.length > 0
                  ? `via ${trip.layoverAirports.join(' · ')}`
                  : 'Direct Flight'}
              </p>
            </div>

            {/* Arrival */}
            <div className="min-w-0 text-right">
              <p className="text-7xl font-black text-slate-900 leading-none font-mono tracking-tighter">
                {trip.arrivalAirport}
              </p>
              {arrCity && (
                <p className="text-sm text-slate-500 mt-2">{arrCity}</p>
              )}
            </div>
          </div>

          {/* Risk badge */}
          {trip.riskLevel && (
            <div className="flex justify-end">
              <RiskBadge level={trip.riskLevel} variant="detail" />
            </div>
          )}
        </div>

        {/* Country risk cards */}
        {parsedFactors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            {parsedFactors.map((factor, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-xl bg-slate-50 border border-gray-200 flex items-center justify-center text-3xl shrink-0 leading-none">
                  {factor.flag}
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-slate-800 truncate">{factor.country}</p>
                  <p className="text-xs text-slate-400 mt-0.5 mb-2">{factor.role}</p>
                  {factor.riskLevel && (
                    <RiskBadge level={factor.riskLevel} variant="country" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Travel Safety News */}
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Travel Safety News</h2>
          {newsLoading && (
            <p className="text-sm text-slate-400">Loading news...</p>
          )}
          {!newsLoading && news.length === 0 && (
            <p className="text-sm text-slate-400">
              No relevant travel safety news found for this route.
            </p>
          )}
          {!newsLoading && news.length > 0 && (
            <div className="space-y-3">
              {(() => {
                const sourceOrder = [];
                news.forEach(a => {
                  if (a.sourceName && !sourceOrder.includes(a.sourceName)) sourceOrder.push(a.sourceName);
                });
                return news.map((article, i) => (
                  <NewsCard key={i} article={article} sourceColorIndex={sourceOrder.indexOf(article.sourceName)} />
                ));
              })()}
            </div>
          )}
        </div>
      </div>
      {showDeleteModal && (
        <DeleteConfirmModal
          deleting={deleting}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}
    </Layout>
  );
}
