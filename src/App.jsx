import { useEffect, useState } from 'react'
import profilePhoto from '../profile-pic.jpg'

const translations = {
  en: {
    nav: ['About', 'Experience', 'Skills', 'Education', 'Contact'],
    hero: {
      eyebrow: 'Backend Engineer',
      intro:
        'I build dependable backend systems, clean APIs, and practical data-driven products with a strong focus on structure, performance, and clarity.',
      ctaPrimary: "Let's talk",
      ctaSecondary: 'View experience',
      visitLabel: 'Visits',
      badgeRole: 'Teaching Assistant at IEE',
      metaLocation: 'Kigali, Rwanda',
      metaLanguages: 'English, French, Kinyarwanda',
    },
    about: {
      eyebrow: 'About',
      title: 'Focused on reliable systems and meaningful outcomes.',
      p1:
        'I am a backend-oriented engineer with experience supporting academic programs and building technical foundations with modern web tools. I enjoy turning complex requirements into simple, well-structured systems.',
      p2:
        'My background in PCM sharpened my analytical thinking, while hands-on work in teaching strengthened my communication, organization, and consistency.',
      stats: ['Professional role', 'Core tools and skills', 'Languages spoken'],
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Professional timeline',
      role: 'Teaching Assistant',
      company: 'Inspire, Educate and Empower (IEE)',
      summary:
        'Supported the Teaching Assistantship Project funded by Mastercard, helping students learn through structured classroom support and academic guidance.',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical and productivity toolkit',
    },
    education: {
      eyebrow: 'Education',
      title: 'Academic foundation',
      items: [
        'Advanced Level Diploma in Physics, Chemistry, Mathematics (PCM)',
        'Ordinary Level',
        'Primary Education',
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Open to meaningful collaboration and new opportunities.',
      p1:
        "If you need a disciplined engineer who values clean implementation and dependable delivery, I'm available for conversation.",
      p2:
        "Send a message with your project, role, or collaboration idea. I'll reply through email with the right next steps.",
      labels: { email: 'Email', phone: 'Phone' },
      form: {
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        namePlaceholder: 'Your name',
        emailPlaceholder: 'you@example.com',
        subjectPlaceholder: 'Project inquiry',
        messagePlaceholder: 'Tell me about your project, role, or idea.',
        helper: 'The form opens your email client with the message prefilled.',
        submit: 'Send message',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      note: 'Designed and developed as a modern personal portfolio.',
    },
    theme: { light: 'Day', dark: 'Night' },
    language: 'Language',
  },
  fr: {
    nav: ['A propos', 'Experience', 'Competences', 'Formation', 'Contact'],
    hero: {
      eyebrow: 'Ingenieur Backend',
      intro:
        'Je construis des systemes backend fiables, des API propres et des produits guides par les donnees avec un fort souci de structure, de performance et de clarte.',
      ctaPrimary: 'Parlons',
      ctaSecondary: "Voir l'experience",
      visitLabel: 'Visites',
      badgeRole: "Assistant d'enseignement chez IEE",
      metaLocation: 'Kigali, Rwanda',
      metaLanguages: 'Anglais, Francais, Kinyarwanda',
    },
    about: {
      eyebrow: 'A propos',
      title: 'Centre sur des systemes fiables et des resultats utiles.',
      p1:
        "Je suis un ingenieur oriente backend avec une experience dans l'accompagnement de programmes educatifs et la mise en place de bases techniques avec des outils web modernes.",
      p2:
        "Ma formation en PCM a renforce ma pensee analytique, tandis que l'enseignement a developpe ma communication, mon sens de l'organisation et ma constance.",
      stats: ['Role professionnel', 'Outils et competences', 'Langues parlees'],
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Parcours professionnel',
      role: "Assistant d'enseignement",
      company: 'Inspire, Educate and Empower (IEE)',
      summary:
        "Appui au projet Teaching Assistantship finance par Mastercard, en accompagnant les etudiants a travers un soutien pedagogique structure et un suivi academique.",
    },
    skills: {
      eyebrow: 'Competences',
      title: 'Boite a outils technique et productive',
    },
    education: {
      eyebrow: 'Formation',
      title: 'Base academique',
      items: [
        'Diplome de niveau avance en Physique, Chimie, Mathematiques (PCM)',
        'Niveau ordinaire',
        'Enseignement primaire',
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Ouvert aux collaborations serieuses et aux nouvelles opportunites.',
      p1:
        "Si vous cherchez un ingenieur rigoureux qui privilegie une implementation propre et une livraison fiable, je suis disponible pour echanger.",
      p2:
        "Envoyez un message avec votre projet, votre role ou votre idee de collaboration. Je repondrai par email avec la suite adaptee.",
      labels: { email: 'Email', phone: 'Telephone' },
      form: {
        name: 'Nom',
        email: 'Email',
        subject: 'Sujet',
        message: 'Message',
        namePlaceholder: 'Votre nom',
        emailPlaceholder: 'vous@exemple.com',
        subjectPlaceholder: 'Demande de projet',
        messagePlaceholder: 'Parlez-moi de votre projet, de votre role ou de votre idee.',
        helper: "Le formulaire ouvre votre client email avec le message pre-rempli.",
        submit: 'Envoyer',
      },
    },
    footer: {
      rights: 'Tous droits reserves.',
      note: 'Concu et developpe comme un portfolio personnel moderne.',
    },
    theme: { light: 'Jour', dark: 'Nuit' },
    language: 'Langue',
  },
  rw: {
    nav: ['Ibyanjye', 'Ubunararibonye', 'Ubumenyi', 'Amashuri', 'Ubutumwa'],
    hero: {
      eyebrow: 'Inzobere muri Backend',
      intro:
        'Nubaka sisiteme za backend zizewe, API zisobanutse, n ibisubizo bishingiye ku makuru, nshyize imbere imiterere myiza, umuvuduko, n ubwumvikane.',
      ctaPrimary: 'Tuvugane',
      ctaSecondary: 'Reba ubunararibonye',
      visitLabel: 'Abasuye',
      badgeRole: 'Teaching Assistant muri IEE',
      metaLocation: 'Kigali, Rwanda',
      metaLanguages: 'Icyongereza, Igifaransa, Ikinyarwanda',
    },
    about: {
      eyebrow: 'Ibyanjye',
      title: 'Nshyira imbaraga ku sisiteme zizewe no ku musaruro ufite akamaro.',
      p1:
        'Ndi umwubatsi wa backend ufite uburambe mu gufasha gahunda z uburezi no kubaka urufatiro rw ikoranabuhanga ukoresheje ibikoresho bya web bigezweho.',
      p2:
        'Amasomo ya PCM yanyubatsemo gutekereza gusesengura, naho akazi ko kwigisha kanongeramo kuvugana neza, gutegura neza, no gukora mu buryo buhoraho.',
      stats: ['Akazi nakoze', 'Ibikoresho n ubumenyi', 'Indimi mvuga'],
    },
    experience: {
      eyebrow: 'Ubunararibonye',
      title: 'Urugendo rw akazi',
      role: 'Teaching Assistant',
      company: 'Inspire, Educate and Empower (IEE)',
      summary:
        'Nafashije muri Teaching Assistantship Project uterwa inkunga na Mastercard, mfasha abanyeshuri binyuze mu kuyobora amasomo no kubakurikirana mu myigire.',
    },
    skills: {
      eyebrow: 'Ubumenyi',
      title: 'Ibikoresho byanjye bya tekiniki n akazi',
    },
    education: {
      eyebrow: 'Amashuri',
      title: 'Urufatiro rw amasomo',
      items: [
        'Impamyabumenyi y amashuri yisumbuye mu Physics, Chemistry, Mathematics (PCM)',
        'Ordinary Level',
        'Amashuri abanza',
      ],
    },
    contact: {
      eyebrow: 'Ubutumwa',
      title: 'Niteguye gukorana n abantu bafite imishinga myiza n amahirwe mashya.',
      p1:
        'Niba ukeneye engineer ukora neza, ukunda kode isukuye kandi wizewe mu gutanga ibisubizo, twavugana.',
      p2:
        'Ohereza ubutumwa burimo umushinga wawe, umwanya ushaka, cyangwa igitekerezo cyo gukorana. Nzagusubiza kuri email.',
      labels: { email: 'Email', phone: 'Telefone' },
      form: {
        name: 'Amazina',
        email: 'Email',
        subject: 'Ingingo',
        message: 'Ubutumwa',
        namePlaceholder: 'Andika amazina yawe',
        emailPlaceholder: 'we@example.com',
        subjectPlaceholder: 'Ubutumwa ku mushinga',
        messagePlaceholder: 'Mbwira iby umushinga wawe, akazi, cyangwa igitekerezo cyawe.',
        helper: 'Ifishi ifungura email yawe ubutumwa bwamaze kuzuzwa.',
        submit: 'Ohereza ubutumwa',
      },
    },
    footer: {
      rights: 'Uburenganzira bwose burabitswe.',
      note: 'Yakozwe nka portfolio igezweho kandi itanga isura nziza.',
    },
    theme: { light: 'Ku manywa', dark: 'Nijoro' },
    language: 'Ururimi',
  },
}

const skills = [
  'Node.js',
  'Express',
  'REST APIs',
  'MongoDB',
  'PostgreSQL',
  'JWT',
  'Git',
  'Microsoft Word',
  'Microsoft Excel',
  'Microsoft PowerPoint',
]

const educationYears = ['2021 - 2024', '2018 - 2021', '2012 - 2018']
const educationSchools = [
  'G.S Saint Joseph Nyamasheke',
  'G.S Saint Joseph Nyamasheke',
  'G.S Saint Jean Bosco Cyangugu',
]

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'rw', label: 'RW' },
]

export default function App() {
  const [visits, setVisits] = useState(1)
  const [theme, setTheme] = useState('dark')
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    const savedLanguage = window.localStorage.getItem('portfolio-language')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme)
    }

    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language)
  }, [language])

  useEffect(() => {
    let isMounted = true

    fetch('https://api.countapi.xyz/hit/kwizera-merveux-portfolio/visits')
      .then((response) => response.json())
      .then((data) => {
        if (isMounted && typeof data.value === 'number') {
          setVisits(data.value)
        }
      })
      .catch(() => {
        if (isMounted) {
          setVisits(1)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  const copy = translations[language]
  const contactLinks = [
    {
      label: copy.contact.labels.email,
      value: 'mervinkwizera@gmail.com',
      href: 'mailto:mervinkwizera@gmail.com',
    },
    {
      label: copy.contact.labels.phone,
      value: '+250 796 116 093',
      href: 'tel:+250796116093',
    },
  ]

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim() ?? ''
    const email = formData.get('email')?.toString().trim() ?? ''
    const subject = formData.get('subject')?.toString().trim() ?? ''
    const message = formData.get('message')?.toString().trim() ?? ''

    const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n')

    window.location.href = `mailto:mervinkwizera@gmail.com?subject=${encodeURIComponent(subject || `Portfolio inquiry from ${name || 'a visitor'}`)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="site-shell" data-theme={theme}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home">
          KM
        </a>

        <nav className="nav">
          <a href="#about">{copy.nav[0]}</a>
          <a href="#experience">{copy.nav[1]}</a>
          <a href="#skills">{copy.nav[2]}</a>
          <a href="#education">{copy.nav[3]}</a>
          <a href="#contact">{copy.nav[4]}</a>
        </nav>

        <div className="toolbar">
          <button
            className="mode-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? copy.theme.light : copy.theme.dark}
          </button>

          <div className="language-switcher" aria-label={copy.language}>
            {languages.map((item) => (
              <button
                key={item.code}
                className={`lang-chip${language === item.code ? ' is-active' : ''}`}
                type="button"
                onClick={() => setLanguage(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>Kwizera Merveux</h1>
            <p className="hero-text">{copy.hero.intro}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                {copy.hero.ctaPrimary}
              </a>
              <a className="button button-secondary" href="#experience">
                {copy.hero.ctaSecondary}
              </a>
              <div className="visit-pill" aria-live="polite">
                <span>{copy.hero.visitLabel}</span>
                <strong>{visits}</strong>
              </div>
            </div>

            <div className="hero-badge">
              <strong>2024 - 2025</strong>
              <span>{copy.hero.badgeRole}</span>
            </div>

            <div className="hero-meta">
              <span>{copy.hero.metaLocation}</span>
              <span>{copy.hero.metaLanguages}</span>
            </div>
          </div>

          <div className="hero-visual reveal reveal-delay">
            <div className="photo-frame">
              <img src={profilePhoto} alt="Kwizera Merveux portrait" />
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">{copy.about.eyebrow}</p>
            <h2>{copy.about.title}</h2>
          </div>

          <div className="about-grid">
            <article className="panel reveal">
              <p>{copy.about.p1}</p>
              <p>{copy.about.p2}</p>
            </article>

            <aside className="panel stat-stack reveal reveal-delay">
              <div>
                <strong>1+</strong>
                <span>{copy.about.stats[0]}</span>
              </div>
              <div>
                <strong>10</strong>
                <span>{copy.about.stats[1]}</span>
              </div>
              <div>
                <strong>3</strong>
                <span>{copy.about.stats[2]}</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow">{copy.experience.eyebrow}</p>
            <h2>{copy.experience.title}</h2>
          </div>

          <div className="timeline">
            <article className="timeline-item reveal">
              <span className="timeline-dot" />
              <div className="timeline-period">Dec 2024 - May 2025</div>
              <div className="timeline-card panel">
                <h3>{copy.experience.role}</h3>
                <p className="muted">{copy.experience.company}</p>
                <p>{copy.experience.summary}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow">{copy.skills.eyebrow}</p>
            <h2>{copy.skills.title}</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div
                className="skill-chip reveal"
                key={skill}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading reveal">
            <p className="eyebrow">{copy.education.eyebrow}</p>
            <h2>{copy.education.title}</h2>
          </div>

          <div className="education-grid">
            {educationYears.map((year, index) => (
              <article
                className="panel education-card reveal"
                key={`${educationSchools[index]}-${year}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <span className="education-year">{year}</span>
                <h3>{copy.education.items[index]}</h3>
                <p>{educationSchools[index]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading reveal">
            <p className="eyebrow">{copy.contact.eyebrow}</p>
            <h2>{copy.contact.title}</h2>
          </div>

          <div className="contact-grid">
            <div className="contact-column">
              <article className="panel reveal contact-intro">
                <p>{copy.contact.p1}</p>
                <p>{copy.contact.p2}</p>
              </article>

              <div className="contact-links">
                {contactLinks.map((link, index) => (
                  <a
                    className="contact-card reveal"
                    href={link.href}
                    key={link.label}
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <span>{link.label}</span>
                    <strong>{link.value}</strong>
                  </a>
                ))}
              </div>
            </div>

            <form className="contact-form panel reveal reveal-delay" onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="field">
                  <span>{copy.contact.form.name}</span>
                  <input
                    name="name"
                    type="text"
                    placeholder={copy.contact.form.namePlaceholder}
                    required
                  />
                </label>

                <label className="field">
                  <span>{copy.contact.form.email}</span>
                  <input
                    name="email"
                    type="email"
                    placeholder={copy.contact.form.emailPlaceholder}
                    required
                  />
                </label>
              </div>

              <label className="field">
                <span>{copy.contact.form.subject}</span>
                <input
                  name="subject"
                  type="text"
                  placeholder={copy.contact.form.subjectPlaceholder}
                  required
                />
              </label>

              <label className="field">
                <span>{copy.contact.form.message}</span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder={copy.contact.form.messagePlaceholder}
                  required
                />
              </label>

              <div className="form-footer">
                <p>{copy.contact.form.helper}</p>
                <button className="button button-primary submit-button" type="submit">
                  {copy.contact.form.submit}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} Kwizera Merveux. {copy.footer.rights}
          </p>
          <p>{copy.footer.note}</p>
        </div>
      </footer>
    </div>
  )
}
