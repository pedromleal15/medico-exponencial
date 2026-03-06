export function Footer() {
  return (
    <footer>
      {/* Main footer */}
      <div className="bg-[#263238] py-14 md:py-16">
        <div className="max-w-[1050px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
            {/* Brand */}
            <div className="lg:col-span-1">
              <img
                src="/assets/logo-medico-exponencial.png"
                alt="Médico Exponencial"
                className="h-10 w-auto mb-5 brightness-200"
              />
              <p className="font-body text-[13px] text-white/50 leading-[1.7] max-w-[220px]">
                Conectando especialistas com as melhores evidências científicas
                para uma prática clínica de excelência.
              </p>
            </div>

            {/* Explorar EMS */}
            <div>
              <h4 className="font-heading font-semibold text-[13px] uppercase tracking-wider text-white/70 mb-5">
                Explorar EMS
              </h4>
              <ul className="flex flex-col gap-3">
                {[
                  'Arquivos EMS',
                  'Trilha de Cursos',
                  'Ferramentas Clínicas',
                  'Especialidades',
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-[13px] text-white/45 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Informações Úteis */}
            <div>
              <h4 className="font-heading font-semibold text-[13px] uppercase tracking-wider text-white/70 mb-5">
                Informações Úteis
              </h4>
              <ul className="flex flex-col gap-3">
                {[
                  'Sobre Olire',
                  'Sobre Lirux',
                  'Dúvidas Frequentes',
                  'Termos de Uso',
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-[13px] text-white/45 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Serviços */}
            <div>
              <h4 className="font-heading font-semibold text-[13px] uppercase tracking-wider text-white/70 mb-5">
                Serviços
              </h4>
              <ul className="flex flex-col gap-3">
                {[
                  'EMS Saúde',
                  'Política de Privacidade',
                  'SAC: 0800 191 914',
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-[13px] text-white/45 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Parceiros & Social */}
            <div>
              <h4 className="font-heading font-semibold text-[13px] uppercase tracking-wider text-white/70 mb-5">
                Parceiros
              </h4>
              <div className="flex items-center gap-3 mb-8">
                <img
                  src="/assets/logo-ems.png"
                  alt="EMS"
                  className="h-8 w-auto opacity-60"
                />
              </div>

              <h4 className="font-heading font-semibold text-[13px] uppercase tracking-wider text-white/70 mb-4">
                Redes Sociais
              </h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-[36px] h-[36px] rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <img
                    src="/assets/icon-facebook.png"
                    alt=""
                    className="w-[16px] h-[16px] opacity-70"
                  />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-[36px] h-[36px] rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <img
                    src="/assets/icon-instagram.png"
                    alt=""
                    className="w-[16px] h-[16px] opacity-70"
                  />
                </a>
                <a
                  href="#"
                  aria-label="YouTube"
                  className="w-[36px] h-[36px] rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <img
                    src="/assets/icon-youtube.png"
                    alt=""
                    className="w-[16px] h-[16px] opacity-70"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-12 pt-6 border-t border-white/10">
            <p className="font-body text-[11px] text-white/35 leading-[1.8] text-center max-w-[800px] mx-auto">
              Este site é destinado exclusivamente a profissionais de saúde. As
              informações aqui contidas não substituem o aconselhamento médico
              profissional. Olire e Lirux são medicamentos — seus usos,
              contraindicações e efeitos colaterais podem ser encontrados nas
              bulas disponíveis no portal ANVISA. EMS S/A — CNPJ
              57.507.378/0003-65.
            </p>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="bg-[#020d13] py-5">
        <div className="max-w-[1050px] mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-[12px] text-white/30">
            &copy; 2026 Médico Exponencial — EMS. Todos os direitos reservados.
          </p>
          <img
            src="/assets/footer-badge.png"
            alt="EMS"
            className="h-[24px] w-auto opacity-50"
          />
        </div>
      </div>
    </footer>
  )
}
