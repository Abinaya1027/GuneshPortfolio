import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Clock3,
  Download,
  Mail,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  achievements,
  dishToGalleryImage,
  dishes,
  expertise,
  experience,
  navigation,
  socialLinks,
} from './data/portfolio';
import type { GalleryImage } from './types/portfolio';

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? 'section-heading--center' : ''}`}>
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function CookingAnimation() {
  return (
    <span className="chef-cooking" aria-hidden="true">
      <svg viewBox="0 0 128 72" focusable="false">
        <g className="cooking-steam" fill="none" stroke="#00A3FE" strokeLinecap="round" strokeWidth="1.5">
          <path d="M82 34c-4-5 4-6 0-11" />
          <path d="M94 31c-4-5 4-6 0-11" />
          <path d="M105 34c-4-5 4-6 0-11" />
        </g>
        <g className="cooking-chef" stroke="#00A3FE" strokeLinejoin="round" strokeWidth="2">
          <path d="M17 19c-4-1-5-7-2-10 2-3 7-3 9 0 2-5 9-5 11 0 4-3 9 0 9 5 0 3-2 5-5 5H17Z" fill="#000000" />
          <path d="M17 19h27v4H17z" fill="#FC1D85" />
          <circle cx="31" cy="31" r="8" fill="#000000" />
          <path d="M27 32h1m7 0h1m-6 4c1 1 3 1 4 0" fill="none" stroke="#FC1D85" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M22 40c3-2 15-2 18 0l6 23H17l5-23Z" fill="#000000" />
          <path d="m23 42 7 6 8-6 4 18H20l3-18Z" fill="#00A3FE" />
          <path d="M30 48v10m0-4h5" fill="none" stroke="#000000" strokeLinecap="round" strokeWidth="1.5" />
        </g>
        <g className="cooking-pan" strokeLinejoin="round">
          <path d="m70 47-12-5" fill="none" stroke="#FC1D85" strokeLinecap="round" strokeWidth="3" />
          <path d="M68 46c10-5 34-5 46 0l-4 10c-12 5-28 5-39 0l-3-10Z" fill="#000000" stroke="#00A3FE" strokeWidth="2" />
          <g className="cooking-chicken">
            <path d="M79 48c2-4 8-5 12-2 4 3 5 7 1 9-3 2-7 1-10-1l-4 2-3-2 4-3c-1-1-1-2 0-3Z" fill="#FC1D85" stroke="#FC1D85" strokeWidth="1.5" />
            <path d="M83 49c2 2 5 3 8 2" fill="none" stroke="#000000" strokeLinecap="round" strokeWidth="1.5" />
          </g>
        </g>
        <path className="cooking-arm" d="M38 41c8 0 16 4 23 7l8-1" fill="none" stroke="#00A3FE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        <circle cx="69" cy="47" r="2.5" fill="#FC1D85" />
        <path className="cooking-flame" d="M84 63c-3-4 3-5 1-9 5 3 6 7 3 10m12-1c-2-3 2-4 1-7 4 3 4 6 2 8" fill="none" stroke="#FC1D85" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      </svg>
    </span>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24);
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const activeItem = [...navigation].reverse().find((item) => {
          const section = document.querySelector<HTMLElement>(item.href);
          return section && section.getBoundingClientRect().top <= 120;
        });
        setActiveHref(activeItem?.href ?? '');
      });
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <a className="wordmark" href="#home" aria-label="Gunesh Ravi, home" onClick={closeMenu}>
        <img className="wordmark-logo" src="/assets/logo.svg" alt="" aria-hidden="true" />
        <span>Gunesh Ravi<span className="wordmark-dot">.</span></span>
      </a>
      <CookingAnimation />
      <button
        className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
      <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
        {navigation.map((item) => (
          <a
            href={item.href}
            key={item.label}
            className={activeHref === item.href ? 'nav-link--active' : undefined}
            aria-current={activeHref === item.href ? 'location' : undefined}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img
        className="hero-image"
        src="/assets/portfolio/gunesh-ravi.jpg"
        alt="Executive Sous Chef Gunesh Ravi"
        loading="eager"
      />
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <div className="hero-kicker"><span className="kicker-line" />Executive Sous Chef <span className="kicker-separator">/</span> Culinary professional</div>
        <h1><span className="hero-name">Gunesh Ravi</span><br /><em className="hero-role">Executive Sous Chef</em></h1>
        <p className="hero-intro">I’m <strong>Gunesh Ravi</strong>, a dedicated chef with over 14 years of experience in international kitchens, applying for Junior Sous Chef.</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#dishes">Explore my work <ArrowDownRight size={16} /></a>
          <a className="text-link text-link--light" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
          <a className="text-link text-link--light cv-download" href="/assets/GuneshRavi.pdf" download>
            Download CV <Download size={15} />
          </a>
        </div>
        <div className="hero-footnote"><span>14+</span><span className="hero-footnote-line" />Years of professional culinary experience</div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about section"><ArrowDown size={16} /><span>Scroll to discover</span></a>
      <div className="hero-side-note">A thoughtful approach to the table</div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="page-width about-grid">
        <div className="about-visual">
          <div className="about-image-wrap">
            <img
              src="/assets/portfolio/gunesh-ravi.jpg"
              alt="Gunesh Ravi, Executive Sous Chef"
              loading="lazy"
            />
          </div>
          <div className="about-image-caption"><span className="caption-mark">“</span><span>Make it with care.<br />Serve it with heart.</span></div>
          <span className="about-index">A LITTLE ABOUT ME <span>— 01</span></span>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="The person behind the plate" title={<>More than a meal.<br /><em>A feeling.</em></>} />
          <p className="about-lead">I am Gunesh Ravi, an Executive Sous Chef with over 14 years of professional experience in international kitchens. My expertise spans Italian, Sushi, and Indian cuisines, with a strong focus on flavor, precision, and presentation.</p>
          <p className="body-copy">Throughout my career, I have worked in fast-paced, high-pressure environments, mastering station management, team collaboration, and training junior staff. I take pride in maintaining the highest standards of food quality while ensuring efficiency and consistency across every dish.</p>
          <p className="body-copy">Beyond my technical skills, I bring creativity, adaptability, and leadership, always striving to inspire my team and deliver exceptional dining experiences. I believe that cooking is not just about food — it’s about creating lasting memories through taste and presentation.</p>
          <div className="about-signoff"><span>With warmth,</span><strong>Gunesh Ravi</strong></div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="expertise section-pad" id="expertise">
      <div className="page-width">
        <div className="expertise-top">
          <SectionHeading
            eyebrow="What I bring to the table"
            title={<>Rooted in craft.<br /><em>Open to discovery.</em></>}
            description="Culinary specialties and kitchen skills developed across more than 14 years of professional experience."
          />
          <div className="expertise-mark" aria-hidden="true"><UtensilsCrossed size={31} strokeWidth={1} /><span>THE CRAFT</span></div>
        </div>
        <div className="expertise-list">
          {expertise.map((item, index) => (
            <div className="expertise-item" key={item}>
              <span className="expertise-number">0{index + 1}</span>
              <span className="expertise-name">{item}</span>
              <ArrowUpRight className="expertise-arrow" size={18} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DishCard({ dish, index, onOpen }: { dish: (typeof dishes)[number]; index: number; onOpen: (image: GalleryImage) => void }) {
  return (
    <article className="dish-card">
      <button
        type="button"
        className="dish-image-button"
        onClick={() => onOpen(dishToGalleryImage(dish))}
        aria-label={`View ${dish.name} image`}
      >
        <img src={dish.image} alt={dish.imageAlt} loading="lazy" />
        <span className="dish-image-index">0{index + 1}</span>
        <span className="dish-view">View dish <ArrowUpRight size={15} /></span>
      </button>
      <div className="dish-meta"><span>Prepared by Chef Gunesh</span><span className="dish-meta-line" /></div>
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <ul className="dish-details">
        {dish.details.map((detail) => <li key={detail}>{detail}</li>)}
      </ul>
    </article>
  );
}

function Dishes({ onOpen }: { onOpen: (image: GalleryImage) => void }) {
  return (
    <section className="dishes section-pad" id="dishes">
      <div className="page-width">
        <div className="dishes-heading">
          <SectionHeading
            eyebrow="A taste of my kitchen"
            title={<>Selected<br /><em>Works.</em></>}
            description="A selection of dishes prepared by Chef Gunesh, from South Indian classics to Italian and Asian-inspired creations."
          />
        </div>
        <div className="dish-grid">
          {dishes.map((dish, index) => <DishCard dish={dish} index={index} key={dish.name} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="journey section-pad" id="journey">
      <div className="page-width journey-grid">
        <div className="journey-intro">
          <SectionHeading
            eyebrow="The path so far"
            title={<>Every kitchen<br />leaves its <em>mark.</em></>}
            description="Professional experience across international kitchens, restaurants, and resorts."
          />
          <a className="text-link journey-download" href="#contact">Let’s talk about my experience <ArrowUpRight size={15} /></a>
        </div>
        <div className="journey-timeline">
          {experience.map((entry) => (
            <article className="timeline-entry" key={entry.company}>
              <span className="timeline-dot"><Clock3 size={14} /></span>
              <div className="timeline-period">{entry.role}</div>
              <h3>{entry.company}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recognition() {
  return (
    <section className="recognition section-pad" id="recognition">
      <div className="page-width recognition-grid">
        <SectionHeading
          eyebrow="The things worth celebrating"
          title={<>Good work is<br /><em>recognized.</em></>}
          description="Recognition earned for dedication and contribution in the kitchen."
        />
        <div className="recognition-cards">
          <article className="recognition-card">
            <span className="recognition-icon"><Award size={20} strokeWidth={1.3} /></span>
            <div><span className="recognition-type">AWARD / RECOGNITION</span><h3>Chef of the Month</h3><p>2025 · Hilton</p></div>
            <ArrowUpRight size={17} />
          </article>
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="achievements section-pad" id="achievements">
      <div className="page-width">
        <SectionHeading
          eyebrow="A few numbers from the journey"
          title={<>Experience, measured<br /><em>in moments.</em></>}
          centered
        />
        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card" key={achievement.label}>
              <p className="achievement-value">{achievement.value}<span>+</span></p>
              <h3>{achievement.label}</h3>
              <p className="achievement-description">{achievement.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get('name')).trim();
    const email = String(formData.get('email')).trim();
    const message = String(formData.get('message')).trim();
    if (!name || !email || !message) {
      setFormError('Please complete each field before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom ${name} (${email})`);
    window.location.href = `mailto:chef.guneshravi@gmail.com?subject=${subject}&body=${body}`;
    setFormError('');
    setSent(true);
  }

  return (
    <section className="contact section-pad" id="contact">
      <div className="page-width contact-grid">
        <div className="contact-copy">
          <SectionHeading
            eyebrow="For good conversations"
            title={<>Get in<br /><em>touch.</em></>}
            description="I’m always open to new opportunities, collaborations, or just a friendly chat about culinary arts. Whether you have a role in mind, need expertise in Italian, Sushi, or Indian cuisine, or want to connect for professional networking, feel free to reach out."
          />
          <div className="contact-details">
            <a href="mailto:chef.guneshravi@gmail.com"><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL</small>chef.guneshravi@gmail.com</span><ArrowUpRight size={15} /></a>
            <a href="tel:+96899617618"><span className="contact-icon"><Phone size={17} /></span><span><small>PHONE</small>+968 9961 7618</span><ArrowUpRight size={15} /></a>
          </div>
          <div className="social-links" aria-label="Social media">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
            ))}
            <a className="cv-link" href="/assets/GuneshRavi.pdf" download><Download size={15} /> Download CV</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading"><span>01 — SAY HELLO</span><p>Tell me a little about what you’re looking for.</p></div>
          <label htmlFor="contact-name">Your name <span>*</span></label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
          <label htmlFor="contact-email">Email address <span>*</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
          <label htmlFor="contact-message">A little about it <span>*</span></label>
          <textarea id="contact-message" name="message" rows={4} placeholder="What’s on your mind?" required maxLength={2000} />
          {formError && <p className="form-feedback form-feedback--error" role="alert">{formError}</p>}
          {sent && <p className="form-feedback" role="status">Your email app should open with your message. If it didn’t, write to chef.guneshravi@gmail.com.</p>}
          <button className="button button--secondary form-submit" type="submit">Send an enquiry <ArrowUpRight size={16} /></button>
          <p className="form-disclaimer">Your message opens in your email app; no information is stored on this site.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <a className="wordmark footer-wordmark" href="#home" aria-label="Gunesh Ravi, home"><img className="wordmark-logo" src="/assets/logo.svg" alt="" aria-hidden="true" /><span>Gunesh Ravi<span className="wordmark-dot">.</span></span></a>
        <p>Made with care.<br /><em>Best shared at the table.</em></p>
        <a className="footer-top" href="#home">Back to the top <ArrowUpRight size={15} /></a>
      </div>
      <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Chef Gunesh Ravi. All rights reserved.</span><span>Executive Sous Chef <span className="footer-star">✳</span></span></div>
    </footer>
  );
}

function Lightbox({ image, onClose, onPrevious, onNext }: { image: GalleryImage | null; onClose: () => void; onPrevious: () => void; onNext: () => void }) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('lightbox-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('lightbox-open');
    };
  }, [image, onClose, onNext, onPrevious]);

  if (!image) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo: ${image.label}`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close image"><X size={22} /></button>
      <button className="lightbox-arrow lightbox-arrow--prev" onClick={onPrevious} aria-label="Previous image"><ArrowLeft size={20} /></button>
      <figure><img src={image.src} alt={image.alt} /><figcaption>{image.label}</figcaption></figure>
      <button className="lightbox-arrow lightbox-arrow--next" onClick={onNext} aria-label="Next image"><ArrowRight size={20} /></button>
    </div>
  );
}

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const openImage = (image: GalleryImage) => setLightboxImage(image);
  const changeImage = (direction: -1 | 1) => {
    if (!lightboxImage) return;
    const images = dishes.map(dishToGalleryImage);
    const currentIndex = images.findIndex((item) => item.label === lightboxImage.label);
    setLightboxImage(images[(currentIndex + direction + images.length) % images.length]);
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Dishes onOpen={openImage} />
        <Journey />
        <Recognition />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <Lightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
        onPrevious={() => changeImage(-1)}
        onNext={() => changeImage(1)}
      />
    </>
  );
}
