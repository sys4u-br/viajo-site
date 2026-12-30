import Image from 'next/image';

const features = [
  { icon: '⌖', title: 'Explore sem pressa', text: 'Encontre lugares que combinam com a sua curiosidade e salve os próximos destinos.' },
  { icon: '✦', title: 'Registre o que viveu', text: 'Cada visita vira memória: marque lugares, conte suas experiências e monte seu mapa.' },
  { icon: '↗', title: 'Avance do seu jeito', text: 'Acompanhe interesses, descubra novos caminhos e desbloqueie badges ao longo da jornada.' },
];
const steps = [
  ['01', 'Escolha um lugar', 'Explore possibilidades perto ou longe e siga a sua curiosidade.'],
  ['02', 'Viva a experiência', 'Conheça, prove, caminhe. O melhor roteiro é o que faz sentido para você.'],
  ['03', 'Deixe sua marca', 'Registre o momento e veja seu progresso ganhar novas cores.'],
];
const faqs = [
  ['O que é o Viajô?', 'O Viajô é um app para descobrir lugares e registrar experiências. A proposta é transformar cada rolê em uma história que fica com você.'],
  ['Preciso planejar uma viagem inteira?', 'Não. Você pode começar por um lugar perto, seguir um interesse ou simplesmente explorar novas ideias.'],
  ['O Viajô já está disponível para download?', 'Os links reais de download ainda são provisórios nesta primeira versão do site. Eles serão atualizados assim que as URLs oficiais forem confirmadas.'],
  ['Meus dados ficam públicos?', 'Esta landing page não coleta dados. As regras completas do app serão publicadas junto da versão oficial e estão identificadas como provisórias nas páginas legais.'],
];

export default function Home() {
  return <main>
    <header className="nav wrap"><a className="brand" href="#top" aria-label="Viajô, início"><Image src="/branding/viajo-logo-full.png" alt="Viajô" width={462} height={192} /></a><nav><a href="#como-funciona">Como funciona</a><a href="#faq">Dúvidas</a><a className="nav-cta" href="#download">Conheça o app</a></nav></header>
    <section className="hero wrap" id="top"><div className="hero-copy"><p className="kicker"><span /> Um convite para sair do óbvio</p><h1>O Brasil fica<br /><em>mais perto</em> quando<br />você vai.</h1><p className="hero-text">Descubra lugares, registre suas experiências e acompanhe tudo o que já viveu. O Viajô é seu mapa pessoal para explorar com mais intenção.</p><div className="hero-actions"><a className="button button-dark" href="#download">Quero conhecer o Viajô <span>↗</span></a><a className="text-link" href="#como-funciona">Ver como funciona <span>↓</span></a></div></div><div className="hero-art" aria-label="Ilustração de um mapa com destinos"><div className="sun">✦</div><div className="map-card"><div className="map-lines" /><span className="pin pin-one">●</span><span className="pin pin-two">●</span><span className="pin pin-three">●</span><div className="map-label label-one">Rio de Janeiro</div><div className="map-label label-two">Chapada</div><div className="route">✦</div></div><div className="floating-note"><span>✦</span><div><b>Seu próximo rolê</b><small>começa com uma ideia</small></div></div></div></section>
    <section className="proof-strip"><div className="wrap strip-inner"><span>Um app para quem gosta de</span><b>descobrir</b><i /> <b>viver</b><i /> <b>guardar histórias</b></div></section>
    <section className="section wrap" id="beneficios"><div className="section-intro"><p className="kicker"><span /> Feito para o seu ritmo</p><h2>Mais do que ir.<br /><em>É estar lá.</em></h2><p>O Viajô junta inspiração e memória em um só lugar, para que cada experiência tenha espaço para acontecer.</p></div><div className="feature-grid">{features.map((feature) => <article className="feature" key={feature.title}><div className="feature-icon">{feature.icon}</div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></section>
    <section className="experience"><div className="wrap experience-grid"><div className="phone-wrap"><div className="phone"><div className="phone-top"><span>9:41</span><span>● ●</span></div><div className="app-head"><b>Olá, viajante <span>✦</span></b><small>Pronto para descobrir?</small></div><div className="app-map"><span className="app-pin a">●</span><span className="app-pin b">●</span><span className="app-pin c">●</span><span className="app-curve">⌁</span></div><div className="app-section-title">Suas conquistas <span>Ver todas</span></div><div className="badges"><div>🏖️<small>Pé na areia</small></div><div>🍲<small>Sabores do Brasil</small></div><div>🧭<small>Primeiro rolê</small></div></div></div></div><div className="experience-copy"><p className="kicker light"><span /> A jornada é sua</p><h2>Um lugar para<br /><em>lembrar do caminho.</em></h2><p>Do primeiro check-in à próxima descoberta, o Viajô acompanha o que torna cada passeio só seu.</p><a className="button button-light" href="#download">Ver o app de perto <span>↗</span></a></div></div></section>
    <section className="section wrap" id="como-funciona"><div className="section-intro centered"><p className="kicker"><span /> Simples assim</p><h2>Comece por onde<br /><em>der vontade.</em></h2></div><div className="steps">{steps.map(([num,title,text]) => <article className="step" key={num}><strong>{num}</strong><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="download" id="download">
      <div className="wrap">
        <div>
          <p className="kicker"><span /> Em breve no seu bolso</p>
          <h2>Seu próximo lugar<br />está <em>esperando.</em></h2>
          <p>Os links oficiais para baixar o Viajô serão adicionados aqui quando estiverem disponíveis.</p>
        </div>
        <div className="store-buttons">
          <a className="store" href="#download">
            <span className="store-icon"></span>
            <span><small>Em breve na</small><b>App Store</b></span>
          </a>
          <a className="store" href="#download">
            <span className="store-icon">▶</span>
            <span><small>Disponível no</small><b>Google Play</b></span>
          </a>
          <small className="placeholder">[URLs de download provisórias]</small>
        </div>
      </div>
    </section>
    <section className="faq section wrap" id="faq">
      <div className="section-intro">
        <p className="kicker"><span /> Ficou curioso?</p>
        <h2>Perguntas que<br /><em>fazem sentido.</em></h2>
      </div>
      <div className="faq-list">
        {faqs.map(([q,a]) => (
          <details key={q}>
            <summary>
              {q}
              <span>+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Image src="/branding/viajo-logo-full-white.png" alt="Viajô" className="footer-logo" width={462} height={192} />
          <p>Descobrir também é um jeito de<br />se encontrar.</p>
        </div>
        <div className="footer-links">
          <div>
            <b>Viajô</b>
            <a href="#beneficios">Sobre o app</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#download">Download</a>
          </div>
          <div>
            <b>Informações</b>
            <a href="#faq">Perguntas frequentes</a>
            <a href="/privacidade">Privacidade</a>
            <a href="/termos">Termos de uso</a>
            <a href="/seguranca-infantil">Segurança infantil</a>
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Viajô.</span>
        <span>Feito para ir mais longe <b>✦</b></span>
      </div>
    </footer>
  </main>;
}
