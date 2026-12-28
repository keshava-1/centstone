import { Outlet } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Chatbot from '../components/Chatbot.jsx';

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252A32]">
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
