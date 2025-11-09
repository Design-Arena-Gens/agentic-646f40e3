export default function Home() {
  return (
    <main className="min-h-screen bg-sky-100 text-slate-900 flex flex-col items-center justify-center gap-12 py-10 px-4">
      <div className="scene">
        <div className="sky-gradient"></div>
        <div className="sun" />
        <div className="mountain mountain--left" />
        <div className="mountain mountain--right" />
        <div className="stadium">
          <div className="crowd crowd--left">
            <span />
            <span />
            <span />
          </div>
          <div className="crowd crowd--right">
            <span />
            <span />
            <span />
          </div>
          <div className="flag">
            <div className="flag__blue">
              <div className="flag__map" />
            </div>
          </div>
        </div>
        <div className="pitch">
          <div className="pitch__line pitch__line--left" />
          <div className="pitch__line pitch__line--right" />
          <div className="pitch__circle" />
          <div className="player">
            <div className="player__shadow" />
            <div className="player__body">
              <div className="player__head">
                <div className="player__hair" />
                <div className="player__face">
                  <div className="player__eye player__eye--left" />
                  <div className="player__eye player__eye--right" />
                  <div className="player__smile" />
                </div>
              </div>
              <div className="player__torso">
                <div className="player__jersey">KS</div>
              </div>
              <div className="player__arm player__arm--left" />
              <div className="player__arm player__arm--right" />
              <div className="player__shorts" />
              <div className="player__leg player__leg--left" />
              <div className="player__leg player__leg--right" />
            </div>
            <div className="ball">
              <div className="ball__pattern" />
            </div>
          </div>
        </div>
        <div className="camera-frame" />
      </div>
      <section className="max-w-2xl text-center space-y-6 bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/40">
        <h1 className="text-3xl font-semibold text-slate-900">
          Animated Short · Young Kosovar Footballer
        </h1>
        <p className="text-lg leading-relaxed text-slate-600">
          Follow a young player from Prishtina as they weave through the pitch
          in a quick highlight clip. The motion, colors, and flag pay tribute to
          Kosovo’s football spirit.
        </p>
        <p className="text-sm uppercase tracking-[0.3em] text-blue-700">
          Rendered live · 12s looping scene
        </p>
      </section>
    </main>
  );
}
