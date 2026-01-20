import logo from "../../assets/psykiater-logo-footer.png";
import logo2 from "../../assets/footer-logo.webp";
export default function Footer() {
  return (
    <footer className="bg-[#070B2E] text-white">
     
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        
    
        <div>
          <div className="mb-4">
            <img
              src={logo}
              alt="Psykiater.no"
              className="h-[92px] object-contain"
            />
          </div>

          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            Psykiater.no, lege og spesialist i avhengighetsmedisin
          </p>

          <p className="text-sm text-gray-300 mb-2">
            <strong>Org no:</strong> 912 875 083
          </p>

          <p className="text-sm text-gray-300 mb-6">
            Våre leger og spesialister er medlemmer av Den norske legeforening
          </p>

          <img
            src={logo2}
            alt="Den norske legeforening"
            className="h-8 mb-6"
          />

          <div className="flex gap-4 text-gray-300">
            <a href="#" aria-label="Facebook" className="hover:text-white">Fb</a>
            <a href="#" aria-label="Instagram" className="hover:text-white">Ig</a>
            <a href="#" aria-label="Pinterest" className="hover:text-white">Pi</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">In</a>
          </div>
        </div>

     
        <div>
          <h4 className="text-lg font-semibold mb-4">Lenker</h4>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li><a href="/" className="hover:text-white">Hjem</a></li>
            <li><a href="/om-oss" className="hover:text-white">Om oss</a></li>
            <li><a href="/kontakt" className="hover:text-white">Kontakt</a></li>
            <li><a href="/artikler" className="hover:text-white">Artikler</a></li>
          </ul>
        </div>

      
        <div>
          <h4 className="text-lg font-semibold mb-4">Klinikker</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li className="flex items-center justify-between border-b border-white/20 pb-2">
              <span>Oslo</span>
              <span>→</span>
            </li>
            <li className="flex items-center justify-between border-b border-white/20 pb-2">
              <span>Ski</span>
              <span>→</span>
            </li>
          </ul>
        </div>

        
        <div>
          <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li>📍 Økern Torgvei 1, 0580 Oslo</li>
            <li>📍 Åsenveien 1, 1400 Ski</li>
            <li>📞 96 04 44 44</li>
            <li>✉️ hei@psykiater.no</li>
          </ul>
        </div>
      </div>

    
      <div className="border-t border-white/20"></div>

     
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-300 gap-4">
        <p>© 2020–{new Date().getFullYear()} Psykiater.no</p>

        <p>
          Designet og utviklet av{" "}
          <a
            href="https://sysinn.no"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline"
          >
            Sysinn.no
          </a>
        </p>

        <div className="flex gap-4">
          <a href="/sidekart" className="hover:text-white">Sidekart</a>
          <a href="/personvern" className="hover:text-white">Personvern</a>
        </div>
      </div>
    </footer>
  );
}
