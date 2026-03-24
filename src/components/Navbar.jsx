import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-sm">
      <Link to="/dashboard" className="flex items-center gap-2.5 group">
        <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
        </svg>
        <span className="font-semibold text-base tracking-tight group-hover:text-blue-300 transition-colors">
          Flight Route Risk Analyzer
        </span>
      </Link>

      {user && (
        <div className="flex items-center gap-5">
          <span className="text-slate-400 text-sm hidden sm:block">{user.email}</span>
          <span className="text-slate-300 text-sm font-medium">{user.username}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 px-3 py-1.5 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
