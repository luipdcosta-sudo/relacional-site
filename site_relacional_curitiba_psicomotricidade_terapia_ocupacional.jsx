export default function RelacionalSite() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-block bg-cyan-100 text-cyan-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Psicomotricidade Relacional • Terapia Ocupacional • Curitiba
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-slate-900 mb-6">
              Desenvolvimento, vínculo e autonomia através do corpo e da relação.
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl">
              Atendimento especializado em psicomotricidade relacional, terapia ocupacional e desenvolvimento infantil para crianças, adolescentes e famílias em Curitiba e região metropolitana.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-cyan-700 hover:bg-cyan-800 text-white px-8 py-4 rounded-2xl text-lg shadow-xl transition-all">
                Agendar Avaliação
              </button>

              <button className="border border-slate-300 hover:border-cyan-700 hover:text-cyan-700 px-8 py-4 rounded-2xl text-lg transition-all bg-white">
                Falar no WhatsApp
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-cyan-200 blur-3xl opacity-30 rounded-full"></div>

            <img
              src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop"
              alt="Desenvolvimento infantil"
              className="relative rounded-[32px] shadow-2xl object-cover h-[650px] w-full"
            />
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-cyan-700 font-semibold uppercase tracking-widest text-sm">
              Diferenciais
            </span>

            <h2 className="text-4xl font-bold mt-4 mb-6">
              Muito além da terapia convencional
            </h2>

            <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Uma abordagem humanizada que integra corpo, emoção, vínculo e desenvolvimento para favorecer autonomia, segurança emocional e aprendizagem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Desenvolvimento Global',
                text: 'Integração entre aspectos emocionais, motores, sociais e cognitivos.',
              },
              {
                title: 'Atendimento Humanizado',
                text: 'Cada criança é compreendida em sua singularidade e história.',
              },
              {
                title: 'Abordagem Relacional',
                text: 'O brincar espontâneo como caminho terapêutico e de transformação.',
              },
              {
                title: 'Trabalho Interdisciplinar',
                text: 'Integração entre família, escola e equipe terapêutica.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-slate-50 p-8 rounded-[28px] shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 mb-6"></div>

                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-cyan-700 font-semibold uppercase tracking-widest text-sm">
              Serviços
            </span>

            <h2 className="text-4xl font-bold mt-4 mb-6">
              Especialidades terapêuticas
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Psicomotricidade Relacional',
                text: 'Favorece desenvolvimento emocional, social e corporal através do brincar espontâneo e da relação.',
              },
              {
                title: 'Terapia Ocupacional Infantil',
                text: 'Intervenções voltadas à autonomia, integração sensorial, coordenação motora e atividades de vida diária.',
              },
              {
                title: 'Psicomotricidade Aquática',
                text: 'O ambiente aquático como espaço de vínculo, organização corporal e segurança emocional.',
              },
              {
                title: 'Integração Sensorial',
                text: 'Estratégias terapêuticas para organização sensorial, autorregulação e participação funcional.',
              },
              {
                title: 'Desenvolvimento Infantil',
                text: 'Acompanhamento global de crianças com dificuldades motoras, emocionais e comportamentais.',
              },
              {
                title: 'Orientação Familiar',
                text: 'Apoio e direcionamento às famílias no processo terapêutico e desenvolvimento da criança.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-[32px] p-10 shadow-md hover:shadow-2xl transition-all"
              >
                <div className="h-16 w-16 bg-cyan-100 rounded-2xl mb-8"></div>

                <h3 className="text-2xl font-bold mb-5">{service.title}</h3>

                <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                  {service.text}
                </p>

                <button className="text-cyan-700 font-semibold hover:underline">
                  Saiba mais →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PÚBLICOS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop"
                alt="Terapia infantil"
                className="rounded-[32px] shadow-2xl h-[550px] object-cover w-full"
              />
            </div>

            <div>
              <span className="text-cyan-700 font-semibold uppercase tracking-widest text-sm">
                Público atendido
              </span>

              <h2 className="text-4xl font-bold mt-4 mb-8 leading-tight">
                Atendimento especializado para diferentes necessidades do desenvolvimento.
              </h2>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  'TEA',
                  'TDAH',
                  'Coordenação motora',
                  'Integração sensorial',
                  'Dificuldades emocionais',
                  'Atrasos do desenvolvimento',
                  'Regulação emocional',
                  'Socialização e vínculo',
                ].map((item, index) => (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-2xl p-5 text-lg font-medium hover:border-cyan-500 transition-all"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="uppercase tracking-widest text-cyan-300 text-sm font-semibold">
              Sobre
            </span>

            <h2 className="text-5xl font-bold mt-4 mb-8 leading-tight">
              Uma abordagem terapêutica centrada no vínculo e no desenvolvimento humano.
            </h2>

            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Acreditamos que o desenvolvimento acontece através da relação. O corpo, o brincar e a experiência emocional são fundamentais para favorecer autonomia, segurança emocional, aprendizagem e participação social.
            </p>

            <div className="space-y-4 text-slate-300 text-lg">
              <p>• Terapia Ocupacional</p>
              <p>• Educação Física</p>
              <p>• Mestrado em Educação</p>
              <p>• Psicomotricidade Relacional</p>
              <p>• Psicomotricidade Aquática</p>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
              alt="Profissional"
              className="rounded-[32px] shadow-2xl object-cover h-[650px] w-full"
            />
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-cyan-700 font-semibold uppercase tracking-widest text-sm">
            Depoimentos
          </span>

          <h2 className="text-4xl font-bold mt-4 mb-16">
            Experiências de famílias
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              'Percebemos melhora na autonomia, na comunicação e na segurança emocional do nosso filho.',
              'O atendimento acolhedor e humanizado fez toda diferença no desenvolvimento da nossa criança.',
              'Uma abordagem extremamente sensível, técnica e comprometida com o desenvolvimento infantil.',
            ].map((quote, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-[28px] p-10 shadow-md"
              >
                <p className="text-lg leading-relaxed text-slate-700 italic">
                  “{quote}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8 mb-14">
            <div>
              <span className="text-cyan-700 font-semibold uppercase tracking-widest text-sm">
                Conteúdo
              </span>

              <h2 className="text-4xl font-bold mt-4">
                Blog sobre desenvolvimento infantil
              </h2>
            </div>

            <button className="border border-cyan-700 text-cyan-700 px-6 py-3 rounded-2xl hover:bg-cyan-700 hover:text-white transition-all w-fit">
              Ver todos os artigos
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              'O que é Psicomotricidade Relacional?',
              'Sinais de dificuldades sensoriais na infância',
              'A importância do brincar no desenvolvimento emocional',
            ].map((article, index) => (
              <div
                key={index}
                className="bg-white rounded-[28px] overflow-hidden shadow-md hover:shadow-2xl transition-all"
              >
                <div className="h-60 bg-slate-200"></div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-5 leading-snug">
                    {article}
                  </h3>

                  <button className="text-cyan-700 font-semibold hover:underline">
                    Ler artigo →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cyan-700 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold leading-tight mb-8">
            Sua criança merece um desenvolvimento acolhedor e especializado.
          </h2>

          <p className="text-xl text-cyan-100 leading-relaxed mb-10 max-w-3xl mx-auto">
            Entre em contato para conhecer a abordagem terapêutica e agendar uma avaliação em Curitiba e região metropolitana.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <button className="bg-white text-cyan-700 px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-all shadow-xl">
              Agendar Avaliação
            </button>

            <button className="border border-white px-8 py-4 rounded-2xl text-lg hover:bg-white hover:text-cyan-700 transition-all">
              WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-white text-2xl font-bold mb-5">
              Relacional
            </h3>

            <p className="leading-relaxed">
              Psicomotricidade Relacional e Terapia Ocupacional em Curitiba e região metropolitana.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Serviços</h4>

            <ul className="space-y-3">
              <li>Psicomotricidade Relacional</li>
              <li>Terapia Ocupacional</li>
              <li>Psicomotricidade Aquática</li>
              <li>Integração Sensorial</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Contato</h4>

            <ul className="space-y-3">
              <li>Curitiba • Paraná</li>
              <li>WhatsApp</li>
              <li>Instagram</li>
              <li>contato@relacional.org</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Atendimento</h4>

            <p className="leading-relaxed">
              Atendimento especializado para crianças, adolescentes, famílias e desenvolvimento infantil.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
