function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

const SOURCE_COLORS = [
  'text-blue-600 bg-blue-50 border-blue-100',
  'text-purple-600 bg-purple-50 border-purple-100',
  'text-emerald-600 bg-emerald-50 border-emerald-100',
  'text-orange-600 bg-orange-50 border-orange-100',
  'text-rose-600 bg-rose-50 border-rose-100',
];

export default function NewsCard({ article, sourceColorIndex = 0 }) {
  const sourceColor = SOURCE_COLORS[sourceColorIndex % SOURCE_COLORS.length];
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-xl border border-gray-200 px-5 py-4 hover:shadow-sm hover:border-gray-300 transition-all duration-150"
    >
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2.5">
          {article.sourceName && (
            <span className={`text-[10px] font-bold uppercase tracking-widest border px-2 py-0.5 rounded ${sourceColor}`}>
              {article.sourceName}
            </span>
          )}
          {article.publishedAt && (
            <span className="text-xs text-slate-400">{formatDate(article.publishedAt)}</span>
          )}
        </div>
        <span className="text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-1">
          Read More
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </span>
      </div>
      <p className="text-sm font-semibold text-slate-800 leading-snug">
        {article.title}
      </p>
      {article.author && (
        <p className="text-xs text-slate-400 mt-1.5">By {article.author}</p>
      )}
    </a>
  );
}
