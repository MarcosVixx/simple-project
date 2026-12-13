import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Clock3, Instagram, MapPin,
  Menu, MessageCircle, Phone, Star, Utensils, X,
} from "lucide-react";

const PHONE = "5562991922885";
const ADDRESS = "R. FV 32, 752-888 - Residencial Forteville, Goiânia - GO, 74370-818";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Pizzaria+Sabor+De+Pizza+R.+FV+32+Residencial+Forteville+Goi%C3%A2nia+GO";
const whatsapp = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const reviews = [
  {
    quote: "Excelente, recomendo. Simpatia, bom atendimento e sabor incrível. O ambiente é super agradável.",
    author: "Mário Sérgio B A",
    detail: "Avaliação no Google",
  },
  {
    quote: "A pizza é sempre uma delícia. Massa do dia, crocante, leve e deliciosa. Sempre que posso eu peço.",
    author: "Marco Aurélio Silva",
    detail: "Local Guide · Google",
  },
  {
    quote: "Atendimento rápido, preço em conta e pizza uma delícia... tudo muito bom.",
    author: "Avaliação de cliente",
    detail: "Google",
  },
];

const gallery = [
  { src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=85", alt: "Pizza artesanal com ingredientes frescos" },
  { src: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85", alt: "Pizza recém-preparada" },
  { src: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=85", alt: "Pizza com cobertura especial" },
  { src: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=700&q=85", alt: "Pizza servida à mesa" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=85", alt: "Pizza com diferentes ingredientes" },
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description?: string }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" onClick={closeMenu}>Sabor <span>De</span> Pizza</a>
          <button className="mobile-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <a href="#inicio" onClick={closeMenu}>Início</a>
            <a href="#sobre" onClick={closeMenu}>Nossa essência</a>
            <a href="#galeria" onClick={closeMenu}>Galeria</a>
            <a href="#avaliacoes" onClick={closeMenu}>Avaliações</a>
            <a href="#contato" onClick={closeMenu}>Contato</a>
          </nav>
          <a className="button button-small header-cta" href={whatsapp("Olá! Gostaria de consultar o cardápio da Sabor De Pizza.")} target="_blank" rel="noreferrer">
            Peça pelo WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-shade" />
          <div className="hero-content container">
            <span className="script-label">Um sabor para cada encontro</span>
            <p className="eyebrow hero-eyebrow">Pizzaria · Goiânia, GO</p>
            <h1>Uma boa pizza.<br /><em>Momentos melhores.</em></h1>
            <p className="hero-description">Sabor, capricho e aquele prazer de reunir quem a gente gosta ao redor da mesa.</p>
            <div className="hero-actions">
              <a className="button" href={whatsapp("Olá! Quero conhecer o cardápio e fazer um pedido.")} target="_blank" rel="noreferrer">Consultar cardápio <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#sobre">Conheça a pizzaria <ArrowDown size={15} /></a>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Feito para compartilhar</span>
            <span className="hero-location"><MapPin size={13} /> Residencial Forteville · Goiânia</span>
          </div>
          <div className="hero-image" role="img" aria-label="Pizza artesanal em destaque" />
        </section>

        <section className="proof-strip" aria-label="Informações da pizzaria">
          <div className="container proof-grid">
            <div className="proof-item"><strong><Star size={17} fill="currentColor" /> 4,2/5</strong><span>Avaliação no Google</span></div>
            <div className="proof-item"><strong>71</strong><span>Avaliações de clientes</span></div>
            <div className="proof-item"><strong>R$ 20–40</strong><span>Faixa por pessoa</span></div>
            <div className="proof-item"><strong>Goiânia</strong><span>Residencial Forteville</span></div>
          </div>
        </section>

        <section className="intro-section section-pad" id="sobre">
          <div className="container intro-grid">
            <div className="intro-visual reveal">
              <img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1100&q=85" alt="Pizza preparada para compartilhar" loading="lazy" />
              <div className="round-stamp"><span>Feita com</span><strong>carinho</strong><span>em cada detalhe</span></div>
              <div className="visual-caption">Uma pausa gostosa no seu dia.</div>
            </div>
            <div className="intro-copy reveal">
              <span className="eyebrow">Mais que uma pizza</span>
              <h2>O melhor ingrediente é estar junto.</h2>
              <p>Acreditamos que pizza combina com conversa boa, encontros espontâneos e momentos que merecem ser lembrados.</p>
              <p>Estamos no Residencial Forteville, em Goiânia, prontos para receber você. Fale com a gente para conhecer as opções do cardápio e fazer seu pedido.</p>
              <a className="underlined-link" href={whatsapp("Olá! Gostaria de saber mais sobre a Sabor De Pizza.")} target="_blank" rel="noreferrer">Fale com a gente <ArrowUpRight size={15} /></a>
              <div className="values">
                <div><span>01</span><strong>Capricho em cada pedido</strong></div>
                <div><span>02</span><strong>Momentos para compartilhar</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="galeria">
          <div className="container">
            <SectionHeading eyebrow="Um convite aos sentidos" title={<>Deu vontade? <em>A gente entende.</em></>} description="Um pouquinho do universo de sabores que inspira uma boa noite de pizza." />
            <div className="gallery-grid">
              {gallery.map((item, index) => (
                <figure className={`gallery-item gallery-item-${index + 1} reveal`} key={item.src}>
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </figure>
              ))}
            </div>
            <p className="image-note">Imagens ilustrativas. Consulte as opções e a disponibilidade diretamente com a pizzaria.</p>
          </div>
        </section>

        <section className="reviews-section section-pad" id="avaliacoes">
          <div className="container">
            <SectionHeading eyebrow="Quem prova, conta" title={<>Palavras de quem já<br />sentou à nossa mesa.</>} description="A experiência de cada cliente faz parte da nossa história." />
            <div className="review-grid">
              {reviews.map((review) => (
                <article className="review-card reveal" key={review.author}>
                  <div className="review-stars" aria-label="5 estrelas">★★★★★</div>
                  <blockquote>“{review.quote}”</blockquote>
                  <div className="review-author"><strong>{review.author}</strong><span>{review.detail}</span></div>
                </article>
              ))}
            </div>
            <div className="review-summary"><strong>4,2 <Star size={15} fill="currentColor" /></strong><span>Nota média · 71 avaliações no Google</span></div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contato">
          <div className="container contact-grid">
            <div className="contact-copy reveal">
              <span className="eyebrow">Venha nos encontrar</span>
              <h2>Sua próxima pizza está mais perto do que imagina.</h2>
              <p>Venha conhecer a gente ou fale pelo WhatsApp para consultar o cardápio e as opções de pedido.</p>
              <div className="contact-list">
                <div className="contact-row"><span className="contact-icon"><MapPin size={18} /></span><div><strong>Nosso endereço</strong><p>{ADDRESS}</p></div></div>
                <div className="contact-row"><span className="contact-icon"><Clock3 size={18} /></span><div><strong>Horário</strong><p>Informação disponível: aos domingos, a partir das 18h. Consulte os demais dias pelo WhatsApp.</p></div></div>
                <div className="contact-row"><span className="contact-icon"><Phone size={18} /></span><div><strong>Telefone / WhatsApp</strong><p>(62) 99192-2885</p></div></div>
              </div>
              <a className="button" href={whatsapp("Olá! Gostaria de consultar o cardápio e os horários de funcionamento.")} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chamar no WhatsApp</a>
            </div>
            <div className="map-panel reveal">
              <div className="map-overlay-card">
                <span className="map-pin"><MapPin size={22} /></span>
                <span className="eyebrow">Estamos aqui</span>
                <h3>Sabor De Pizza</h3>
                <p>Residencial Forteville<br />Goiânia — Goiás</p>
                <a className="button button-light" href={MAP_URL} target="_blank" rel="noreferrer">Como chegar <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container reveal">
            <span className="script-label">Hoje combina com pizza</span>
            <h2>Reúna quem você gosta.<br /><em>O sabor fica por nossa conta.</em></h2>
            <p>Consulte o cardápio e faça seu pedido pelo WhatsApp.</p>
            <a className="button button-light" href={whatsapp("Olá! Vim pelo site e gostaria de fazer um pedido.")} target="_blank" rel="noreferrer">Fazer meu pedido <ArrowUpRight size={16} /></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#inicio">Sabor <span>De</span> Pizza</a>
            <p>Uma boa pizza transforma qualquer encontro em um momento especial. Esperamos por você em Goiânia.</p>
          </div>
          <div className="footer-column"><strong>Explore</strong><a href="#inicio">Início</a><a href="#sobre">Nossa essência</a><a href="#galeria">Galeria</a><a href="#avaliacoes">Avaliações</a></div>
          <div className="footer-column"><strong>Contato</strong><a href="#contato">Como chegar</a><a href={whatsapp("Olá!")} target="_blank" rel="noreferrer">WhatsApp</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={14} /> Instagram</a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Sabor De Pizza. Todos os direitos reservados.</span><a href="#inicio">Voltar ao topo ↑</a></div>
      </footer>

      <a className="whatsapp-float" href={whatsapp("Olá! Vim pelo site e gostaria de fazer um pedido.")} target="_blank" rel="noreferrer" aria-label="Fale com a Sabor De Pizza pelo WhatsApp"><MessageCircle size={23} /></a>
    </>
  );
}

export default App;