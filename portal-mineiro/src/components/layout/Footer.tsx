import Image from 'next/image';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="text-white mt-auto"
      style={{
        background: 'linear-gradient(to right, #1a5c2a 60%, #4caf50 100%)',
      }}
    >
      <div className="max-w-full px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center">
              <Image
                src="/logo_horizontal.png"
                alt="ENDIAMA E.P."
                width={160}
                height={48}
                className="object-contain brightness-0 invert"
              />
            </div>
            <p className="text-[#a5d6a7] text-xs leading-relaxed text-justify-enterprise">
              Sistema integrado de monitorização, gestão e análise das operações mineiras diamantíferas de Angola.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-semibold text-white text-sm mb-3">Módulos</p>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-[#a5d6a7]">
              {['Dashboard', 'Operações', 'Minas', 'Mapa', 'Alertas', 'Relatórios'].map(link => (
                <span key={link} className="hover:text-white transition-colors cursor-pointer">{link}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold text-white text-sm mb-3">Contacto</p>
            <div className="space-y-1.5 text-xs text-[#a5d6a7]">
              <p>Rua Rainha Ginga, nº 77</p>
              <p>Luanda — Angola</p>
              <p>portal.mineiro@endiama.ao</p>
              <p>+244 222 338 800</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#a5d6a7]">
          <p>© {year} ENDIAMA E.P. — Empresa Nacional de Diamantes de Angola. Todos os direitos reservados.</p>
          <p>Portal Mineiro v1.0.0 — Uso Exclusivo Interno</p>
        </div>
      </div>
    </footer>
  );
}
