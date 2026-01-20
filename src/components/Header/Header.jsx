import { useState, useEffect } from "react";
import logo from "../../assets/logo-1.svg";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  const [marketingMenu, setMarketingMenu] = useState([]);
  const [developmentMenu, setDevelopmentMenu] = useState([]);
  const [designMenu, setDesignMenu] = useState([]);

  useEffect(() => {
    fetch("https://sysinn.net/psykiater.no/wp-json/wp/v2/menu-items?menus=14&per_page=100")
      .then(res => res.json())
      .then(data => setMarketingMenu(data))
      .catch(err => console.error("Marketing menu error:", err));

    fetch("https://sysinn.net/psykiater.no/wp-json/wp/v2/menu-items?menus=11&per_page=100")
      .then(res => res.json())
      .then(data => setDevelopmentMenu(data))
      .catch(err => console.error("Development menu error:", err));

    fetch("https://sysinn.net/psykiater.no/wp-json/wp/v2/menu-items?menus=12&per_page=100")
      .then(res => res.json())
      .then(data => setDesignMenu(data))
      .catch(err => console.error("Design menu error:", err));
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setMegaOpen(true);
  };
  const handleMouseLeave = () => {
    setHoverTimeout(setTimeout(() => setMegaOpen(false), 300)); 
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b z-50 shadow-sm">
      <div className="max-w-[1224px] mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="Media Marketing" className="h-10" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 relative">
          <a href="/" className="menu-link font-semibold text-gray-800 hover:text-[#003087] transition">HJEM</a>

          {/* Mega Menu */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="menu-link flex items-center gap-1 font-semibold text-gray-800 hover:text-[#003087] transition">
              RUS OG AVHENGIGHET
              <span className="text-sm">▾</span>
            </button>

            {megaOpen && (
              <div className="absolute left-0 top-full mt-4 w-[900px] bg-white border rounded-xl shadow-2xl p-8 grid grid-cols-3 gap-8 transition-all duration-300 z-50">

                {/* Marketing */}
                <div>
                  <h4 className="mega-title text-lg font-bold mb-4 border-b border-gray-200 pb-2">Eksterne Tjenester</h4>
                  <ul className="mega-list space-y-3">
                    {marketingMenu.map(item => (
                      <li key={item.id}>
                        <a
                          href={item.url}
                          className="block text-gray-700 hover:text-[#003087] transition font-medium"
                          dangerouslySetInnerHTML={{ __html: item.title.rendered }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Development */}
                <div>
                  <h4 className="mega-title text-lg font-bold mb-4 border-b border-gray-200 pb-2">RUS OG AVHENGIGHET</h4>
                  <ul className="mega-list space-y-3">
                    {developmentMenu.map(item => (
                      <li key={item.id}>
                        <a
                          href={item.url}
                          className="block text-gray-700 hover:text-[#003087] transition font-medium"
                          dangerouslySetInnerHTML={{ __html: item.title.rendered }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Design */}
                <div>
                  <h4 className="mega-title text-lg font-bold mb-4 border-b border-gray-200 pb-2">TERAPI</h4>
                  <ul className="mega-list space-y-3">
                    {designMenu.map(item => (
                      <li key={item.id}>
                        <a
                          href={item.url}
                          className="block text-gray-700 hover:text-[#003087] transition font-medium"
                          dangerouslySetInnerHTML={{ __html: item.title.rendered }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            )}
          </div>

          <Link to="/blog" className="menu-link font-semibold text-gray-800 hover:text-[#003087] transition">ARTIKLER</Link>
          <Link to="/about" className="menu-link font-semibold text-gray-800 hover:text-[#003087] transition">OM OSS</Link>
          <Link to="/contact" className="menu-link font-semibold text-gray-800 hover:text-[#003087] transition">KONTAKT</Link>
        </nav>

        {/* Search */}
        <div className="hidden lg:block">
          <input
            type="text"
            placeholder="Search..."
            className="border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* CTA */}
        <button className="hidden lg:block px-5 py-2 rounded-full border border-[#003087] text-[#003087] font-medium hover:bg-[#003087] hover:text-white transition">
          Bestill Time
        </button>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-2xl text-[#003087]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t px-4 py-4 space-y-4">

          <input
            type="text"
            placeholder="Search..."
            className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm"
          />

          <a className="mobile-link" href="/">Home</a>

          <details className="group">
            <summary className="mobile-link cursor-pointer flex justify-between">
              Services
              <span>▾</span>
            </summary>
            <div className="pl-4 mt-2 space-y-2 text-sm text-gray-600">
              {marketingMenu.map(item => (
                <a key={item.id} href={item.url} className="block" dangerouslySetInnerHTML={{ __html: item.title.rendered }} />
              ))}
              {developmentMenu.map(item => (
                <a key={item.id} href={item.url} className="block" dangerouslySetInnerHTML={{ __html: item.title.rendered }} />
              ))}
              {designMenu.map(item => (
                <a key={item.id} href={item.url} className="block" dangerouslySetInnerHTML={{ __html: item.title.rendered }} />
              ))}
            </div>
          </details>

          <a className="mobile-link" href="/blog">Blog</a>
          <a className="mobile-link" href="/about">About us</a>
          <a className="mobile-link" href="/contact">Contact</a>

          <button className="w-full px-4 py-2 rounded-full bg-[#003087] text-white font-medium">
            Bestill Time
          </button>
        </div>
      )}
    </header>
  );
}
