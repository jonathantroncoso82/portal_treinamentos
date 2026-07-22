import { Outlet, Link, useNavigate } from 'react-router-dom';

const Layout = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <nav className="w-64 bg-gray-900 text-white p-6 shadow-lg">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Nava Flow</h1>
          <p className="text-sm text-gray-400 mt-1">Capacitações</p>
        </div>
        <ul className="space-y-2">
          <li>
            <Link
              to="/"
              className="block px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/courses"
              className="block px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Cursos
            </Link>
          </li>
          <li>
            <Link
              to="/categories"
              className="block px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Categorias
            </Link>
          </li>
          <li>
            <Link
              to="/materials"
              className="block px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Materiais
            </Link>
          </li>
          <li>
            <Link
              to="/progress"
              className="block px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Meu Progresso
            </Link>
          </li>
        </ul>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-sm text-gray-400 mb-4">
            Olá, {user?.name || 'Usuário'}
          </p>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Sair
          </button>
        </div>
      </nav>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
