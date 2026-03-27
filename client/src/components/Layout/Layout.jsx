import StarBackground from './StarBackground';
import Header from './Header';
import './Layout.css';

export default function Layout({ children, stats }) {
  return (
    <div className="layout">
      <StarBackground />
      <Header stats={stats} />
      <main className="layout__main">
        {children}
      </main>
    </div>
  );
}
