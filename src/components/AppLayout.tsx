import { Link } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { AppNav } from './AppNav';

export function AppLayout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <Link to="/" className="app-logo">AI Resume Builder</Link>
        <AppNav />
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
