import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

const skills = [
  {
    icon: 'fa-database',
    title: 'Data & database design',
    summary: 'Structuring and analyzing data with relational models and reporting tools.',
    tags: ['ERD', 'Relational Modeling', 'SQL', 'Excel'],
  },
  {
    icon: 'fa-chart-pie',
    title: 'Business intelligence',
    summary: 'Creating dashboards and turning data into clear, useful insights.',
    tags: ['Power BI', 'SPSS', 'Tableau', 'OpenRefine'],
  },
  {
    icon: 'fa-sitemap',
    title: 'System design',
    summary: 'Planning system architecture, workflows, and information structures.',
    tags: ['System Architecture', 'ERD', 'SQL', 'PHP'],
  },
  {
    icon: 'fa-code',
    title: 'Web development',
    summary: 'Building practical interfaces and web-based information systems.',
    tags: ['JavaScript', 'HTML', 'CSS', 'React', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    icon: 'fa-clipboard-check',
    title: 'Systems analysis',
    summary: 'Clarifying requirements and organizing records and operational information.',
    tags: ['Microsoft 365', 'Project Management', 'Data Analysis'],
  },
  {
    icon: 'fa-language',
    title: 'Communication',
    summary: 'Working effectively across institutional, academic, and community settings.',
    tags: ['English', 'Bahasa Melayu', 'Japanese (Beginner)', 'Prompt Engineering'],
  },
];

const projects = [
  {
    id: 'unireserve',
    title: 'UniReserve',
    category: 'Facility booking',
    icon: 'fa-volleyball',
    summary: 'A university sports booking platform for browsing facilities and equipment, checking venue details, and following a sign-in and approval-based reservation flow.',
    highlights: ['Sports facility catalog with venue and capacity details', 'Facility availability and reservation workflow', 'Sports equipment listings with available quantities', 'University sign-in and staff approval flow'],
    tags: ['Facility Booking', 'Reservation Workflow', 'Equipment Lending','Student Grouping Assignments'],
    link: 'https://unireserve.lamanrasmi.com',
    gallery: [
      { src: publicAsset('Img/Project2.webp'), label: 'Homepage overview' },
      { src: publicAsset('Img/unireserve-availability.jpg'), label: 'Live availability' },
      { src: publicAsset('Img/unireserve-facilities.jpg'), label: 'Featured facilities' },
      { src: publicAsset('Img/unireserve-equipment.jpg'), label: 'Sports equipment' },
      { src: publicAsset('Img/unireserve-how-it-works.jpg'), label: 'Booking steps' },
      { src: publicAsset('Img/unireserve-student-dashboard.jpg'), label: 'Student dashboard' },
      { src: publicAsset('Img/unireserve-analytics.jpg'), label: 'Dashboard booking overview' },
      { src: publicAsset('Img/unireserve-calendar.jpg'), label: 'Booking calendar' },
      { src: publicAsset('Img/unireserve-booking.jpg'), label: 'Facility booking selection' },
      { src: publicAsset('Img/unireserve-student-facilities.jpg'), label: 'Student facilities' },
      { src: publicAsset('Img/unireserve-report-issue.jpg'), label: 'Maintenance issue report' },
      { src: publicAsset('Img/unireserve-contact.jpg'), label: 'Contact information' },
    ],
  },
  {
    id: 'student-hub',
    title: 'Student Hub',
    category: 'Student services',
    icon: 'fa-users',
    summary: 'A student information portal bringing campus updates and resources together, with a latest-articles carousel and a student sign-in entry point.',
    highlights: ['Centralized student information', 'Campus article carousel', 'Academic support resources'],
    tags: ['Student Services', 'Academic Support', 'Web Platform','Prototype Design','Individual Projects'],
    link: 'https://nomaximus.github.io/IMS566-ABDUL-KHALIQ-BIN-ABDUL-RAHMAN/',
    gallery: [
      { src: publicAsset('Img/Project1.webp'), label: 'Student Hub homepage' },
      { src: publicAsset('Img/Project1_2.png'), label: 'Student dashboard' },
      { src: publicAsset('Img/Project1_3.png'), label: 'Course Registration' },
      { src: publicAsset('Img/Project1_4.jpeg'), label: 'Mobile view', orientation: 'portrait' },
    ],
  },
  {
    id: 'E-Communication',
    title: 'E-Communication',
    category: 'Development Project Software, Capstone Project,',
    icon: 'fa-users',
    summary: 'A system that bring localized communication within organizations. Secure, Confidential, Better.',
    highlights: ['Localized Communication', 'Built-in WBS', 'Confidential more secure than email'],
    tags: ['E-Commerce', 'Localized Communication', 'Capstone Project','Prototype Design','Individual Projects'],
    link: '',
    gallery: [
      { src: publicAsset(''), label: 'Localized communication overview' },
      { src: '', label: 'Work breakdown structure' },
      { src: '', label: 'Secure messaging flow' },
      { src: '', label: 'System dashboard' },
    ],
  },
];

const approachSlides = [
  {
    title: 'Understand the need',
    detail: 'Start with the people, context, and problem behind the process.',
    src: publicAsset('Img/Background_1.jpeg'),
    alt: 'Me',
  },
  {
    title: 'Map the workflow',
    detail: 'Make handoffs, decisions, and friction points visible.',
    src: publicAsset('Img/Background_2.jpeg'),
    alt: 'UniReserve booking steps presented as a workflow',
  },
  {
    title: 'Design for people',
    detail: 'Shape clear screens around what users need to do.',
    src: publicAsset('Img/Background_3.jpeg'),
    alt: 'UniReserve student dashboard with booking information',
    objectPosition: '50% 42%',
  },
  {
    title: 'Learn and improve',
    detail: 'Use feedback and useful data to keep improving the system.',
    src: publicAsset('Img/Background_4.jpeg'),
    alt: 'UniReserve analytics dashboard summarizing booking activity',
  },
];

const journey = [
  {
    period: '2025 — Present',
    title: 'Bachelor of Information Science (Honours), Information System Management',
    place: 'Universiti Teknologi MARA, Puncak Perdana Campus, Selangor',
    detail: 'CGPA: 3.47.',
    type: 'EDUCATION',
  },
  {
    period: '2023 — 2025',
    title: 'Diploma in Information Science',
    place: 'Universiti Teknologi MARA, Puncak Perdana Campus, Selangor',
    detail: 'CGPA: 3.25.',
    type: 'EDUCATION',
  },
  {
    period: 'Feb — May 2025',
    title: 'Intern, Dewan Undangan Negeri Sarawak',
    place: 'Sarawak, Malaysia',
    detail: 'Handled confidential documents, supported event logistics, organized tenders in Excel, edited Hansard records, and assisted with authorized disposal and archiving.',
    type: 'EXPERIENCE',
  },
  {
    period: 'Feb — May 2025',
    title: 'Family Food Stall Operations',
    place: 'Burger Hawra’s',
    detail: 'Built a cash flow model, set up operations with self-funded capital, and managed weekly ingredient inventory.',
    type: 'EXPERIENCE',
  },
  {
    period: '2024 — 2025',
    title: 'Student Leadership & Community Outreach',
    place: 'UiTM Cawangan Sarawak',
    detail: 'Led outreach coordination, served as Assistant Vice-President of the Student Development Department, and managed class outreach logistics.',
    type: 'LEADERSHIP',
  },
];

function Icon({ name }) {
  return <i className={`fa-solid ${name}`} aria-hidden="true" />;
}

const socialProfiles = [
  { name: 'Email', handle: 'Abdkhaliq89@gmail.com', url: 'mailto:Abdkhaliq89@gmail.com', icon: 'fa-envelope', iconFamily: 'fa-solid', signal: 'SEND AN EMAIL' },
];

function SocialLinks({ compact = false }) {
  if (compact) {
    return (
      <div className="hero-socials" aria-label="Social links">
        <span className="hero-social-label">FIND ME ONLINE</span>
        <div className="hero-social-links">
          {socialProfiles.map((profile) => (
          <a href={profile.url} key={profile.name} target={profile.url.startsWith('mailto:') ? undefined : '_blank'} rel={profile.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'} aria-label={`${profile.name === 'Email' ? 'Email' : 'Open'} ${profile.name === 'Email' ? profile.handle : profile.name}`}>
            <i className={`${profile.iconFamily || 'fa-brands'} ${profile.icon}`} aria-hidden="true" />
              <span>{profile.name}</span>
              <Icon name="fa-arrow-up-right-from-square" />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="social-console">
      <div className="social-console-heading">
        <span><span className="status-dot" /> SOCIAL UPLINK</span>
        <span>{socialProfiles.length} {socialProfiles.length === 1 ? 'CHANNEL' : 'CHANNELS'} ONLINE</span>
      </div>
      <div className="social-link-grid">
        {socialProfiles.map((profile, index) => (
          <a
            className="social-link-card"
            href={profile.url}
            key={profile.name}
            target={profile.url.startsWith('mailto:') ? undefined : '_blank'}
            rel={profile.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={`${profile.name === 'Email' ? 'Email' : 'Open'} ${profile.name === 'Email' ? profile.handle : profile.name}`}
          >
            <span className="social-card-index">0{index + 1}</span>
            <span className="social-card-icon"><i className={`${profile.iconFamily || 'fa-brands'} ${profile.icon}`} aria-hidden="true" /></span>
            <span className="social-card-copy"><strong>{profile.name}</strong><small>{profile.handle}</small></span>
            <span className="social-card-open"><Icon name="fa-arrow-up-right-from-square" /></span>
            <span className="social-card-signal">{profile.signal}</span>
          </a>
        ))}
      </div>
      <p className="social-console-note">OPEN A CHANNEL <span>↗</span> LINKS OPEN IN A NEW TAB</p>
    </div>
  );
}

function PageHeading({ index, eyebrow, title, accent, description }) {
  return (
    <div className="section-heading section-heading-row">
      <div><span className="section-index">{index} / {eyebrow}</span><h1>{title} <em>{accent}</em></h1></div>
      <p>{description}</p>
    </div>
  );
}

function SkillGrid({ limit }) {
  const items = limit ? skills.slice(0, limit) : skills;
  return (
    <div className="skill-grid">
      {items.map((skill, index) => (
        <article className="skill-card panel" key={skill.title}>
          <div className="skill-top"><span className="skill-icon"><Icon name={skill.icon} /></span><span className="skill-number">0{index + 1}</span></div>
          <h3>{skill.title}</h3><p>{skill.summary}</p>
          <div className="tag-list">{skill.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </article>
      ))}
    </div>
  );
}

function ApproachShowcase({ statement, compact = false, showLink = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartRef = useRef(null);
  const suppressClickRef = useRef(false);
  const count = approachSlides.length;
  const previousIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  function moveSlide(direction) {
    setActiveIndex((current) => (current + direction + count) % count);
  }

  function handlePointerDown(event) {
    suppressClickRef.current = false;
    if (event.target instanceof Element && event.target.closest('.approach-arrow, .approach-gallery-dots button')) return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event) {
    if (!dragStartRef.current) return;
    const deltaX = event.clientX - dragStartRef.current.x;
    const deltaY = event.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    if (Math.abs(deltaX) >= 42 && Math.abs(deltaX) > Math.abs(deltaY)) {
      suppressClickRef.current = true;
      moveSlide(deltaX < 0 ? 1 : -1);
    }
  }

  function handleSlideClick(event, index, position) {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      if (event.detail !== 0) {
        event.preventDefault();
        return;
      }
    }
    if (position === 'current') moveSlide(1);
    else setActiveIndex(index);
  }

  function handleKeyDown(event) {
    if (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName))) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveSlide(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveSlide(1);
    }
  }

  return (
    <article className={`about-statement approach-showcase panel${compact ? ' is-stacked' : ''}`}>
      <div className="approach-copy">
        <span className="tiny-label">My Background</span>
        <p>{statement}</p>
        {showLink && <Link className="text-link" to="/about">More about me <Icon name="fa-arrow-right" /></Link>}
      </div>
      <div
        className="approach-gallery"
        role="region"
        aria-label="Activities in action"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { dragStartRef.current = null; }}
      >
        <div className="approach-gallery-heading"><span>ACTIVITIES IN ACTION</span><span>DRAG OR USE ARROWS</span></div>
        <div className="approach-gallery-stage">
          <div className="approach-card-stack">
            {approachSlides.map((slide, index) => {
              const distance = (index - activeIndex + count) % count;
              const position = distance === 0 ? 'current' : distance === 1 ? 'next' : distance === count - 1 ? 'prev' : 'far';

              return (
                <button
                  type="button"
                  className={`approach-slide approach-slide-${position}`}
                  key={slide.title}
                  onClick={(event) => handleSlideClick(event, index, position)}
                  aria-label={position === 'current' ? `${index + 1} of ${count}: ${slide.title}. Activate to advance.` : `Show ${slide.title}`}
                  aria-current={position === 'current' ? 'true' : undefined}
                  aria-hidden={position === 'far' ? 'true' : undefined}
                  tabIndex={position === 'far' ? -1 : 0}
                >
                  {slide.src && <img src={slide.src} alt={position === 'current' ? slide.alt : ''} loading="lazy" decoding="async" draggable="false" style={slide.objectPosition ? { objectPosition: slide.objectPosition } : undefined} />}
                  {position === 'current' ? (
                    <span className="approach-slide-caption">
                      <span>{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                      <strong>{slide.title}</strong>
                      <span>{slide.detail}</span>
                    </span>
                  ) : <span className="approach-slide-label">{slide.title}</span>}
                </button>
              );
            })}
          </div>
          <button type="button" className="approach-arrow approach-arrow-prev" onClick={() => moveSlide(-1)} aria-label={`Previous: ${approachSlides[previousIndex].title}`}><Icon name="fa-chevron-left" /></button>
          <button type="button" className="approach-arrow approach-arrow-next" onClick={() => moveSlide(1)} aria-label={`Next: ${approachSlides[nextIndex].title}`}><Icon name="fa-chevron-right" /></button>
        </div>
        <div className="approach-gallery-footer">
          <span className="approach-gallery-count" aria-live="polite" aria-atomic="true">{String(activeIndex + 1).padStart(2, '0')} <i>/ {String(count).padStart(2, '0')}</i></span>
          <div className="approach-gallery-dots" role="group" aria-label="Choose an approach step">
            {approachSlides.map((slide, index) => (
              <button type="button" key={slide.title} onClick={() => setActiveIndex(index)} aria-label={`Show ${slide.title}`} aria-pressed={index === activeIndex} />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function getProjectHostname(link) {
  if (!link) return 'NO LIVE LINK';
  try {
    return new URL(link).hostname;
  } catch {
    return 'NO LIVE LINK';
  }
}

function ProjectGrid({ items, onSelect, onPreview }) {
  return (
    <div className="project-grid">
      {items.map((project, index) => (
        <article className="project-card panel" key={project.id}>
          <div className="project-gallery">
            <button type="button" className="project-cover" onClick={() => onPreview(project, 0)} aria-label={`Open ${project.title} screenshot gallery, starting with ${project.gallery[0].label}`}>
              <span className="cover-browser" aria-hidden="true">
                <span className="cover-browser-bar">
                  <span className="browser-dots"><i /><i /><i /></span>
                  <span className="browser-address"><Icon name="fa-lock" /> {getProjectHostname(project.link)}</span>
                  <span className="browser-status"><span className="status-dot" /> SCREEN CAPTURE</span>
                </span>
                <span className="cover-screen">
                  {project.gallery[0].src
                    ? <img src={project.gallery[0].src} alt="" loading="lazy" decoding="async" />
                    : <span className="cover-empty"><Icon name="fa-image" /> {project.gallery[0].label} coming soon</span>}
                  <span className="cover-hover"><span><Icon name="fa-up-right-and-down-left-from-center" /> EXPLORE PROJECT</span></span>
                </span> 
              </span>
              <span className="cover-caption">
                <span><strong>{project.gallery[0].label}</strong><small>HOMEPAGE PREVIEW</small></span>
                <span className="cover-count"><Icon name="fa-images" /> {project.gallery.filter((item) => item.src).length} / {project.gallery.length} SCREENS</span>
              </span>
            </button>
          </div>
          <div className="project-content">
            <div className="project-meta"><span>0{index + 1} / STUDENT SYSTEM</span><Icon name={project.icon} /></div>
            <h2>{project.title}</h2><p>{project.summary}</p>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <button type="button" className="project-detail-link" onClick={() => onSelect(project)}>Explore project <Icon name="fa-arrow-right" /></button>
          </div>
        </article>
      ))}
      {items.length === 0 && <p className="empty-state" role="status">No projects match your search. Try a different term.</p>}
    </div>
  );
}

function ProjectDialog({ project, imageViewer, onClose, onImageChange }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState(null);
  const [slidePhase, setSlidePhase] = useState('idle');
  const [slideDirection, setSlideDirection] = useState(-1);
  const closeButtonRef = useRef(null);
  const wheelPhaseRef = useRef('idle');
  const slideTimerRef = useRef(0);
  const swipeStartRef = useRef(null);
  const isOpen = Boolean(project || imageViewer);
  const galleryItem = imageViewer?.project.gallery[imageViewer.index];
  const tapeCards = imageViewer?.project.gallery.map((item, index) => {
    const count = imageViewer.project.gallery.length;
    const offset = index === imageViewer.index ? 0 : index === (imageViewer.index - 1 + count) % count ? -1 : index === (imageViewer.index + 1) % count ? 1 : null;
    return { item, index, offset };
  }).filter((card) => card.offset !== null) ?? [];

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [imageViewer?.project.id, imageViewer?.index]);

  useEffect(() => () => window.clearTimeout(slideTimerRef.current), []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    return () => {
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!project && !imageViewer) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [project, imageViewer, onClose, onImageChange]);

  if (!project && !imageViewer) return null;

  function zoomBy(amount) {
    setZoom((current) => {
      const nextZoom = Math.min(3, Math.max(0.75, current + amount));
      if (nextZoom <= 1) setPan({ x: 0, y: 0 });
      return nextZoom;
    });
  }

  function transitionGallery(direction) {
    const count = imageViewer.project.gallery.length;
    const nextIndex = (imageViewer.index + direction + count) % count;
    transitionToGallery(nextIndex, direction > 0 ? -1 : 1);
  }

  function transitionToGallery(nextIndex, direction) {
    if (nextIndex === imageViewer.index || wheelPhaseRef.current !== 'idle') return;

    wheelPhaseRef.current = 'exiting';
    setSlideDirection(direction);
    setSlidePhase('exiting');
    slideTimerRef.current = window.setTimeout(() => {
      onImageChange(nextIndex);
      setSlidePhase('entering');
      wheelPhaseRef.current = 'entering';
      slideTimerRef.current = window.setTimeout(() => {
        setSlidePhase('idle');
        wheelPhaseRef.current = 'idle';
      }, 380);
    }, 170);
  }

  function handleThumbnailSelect(index) {
    transitionToGallery(index, index > imageViewer.index ? -1 : 1);
  }

  function handleGalleryWheel(event) {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) >= 12) transitionGallery(delta > 0 ? 1 : -1);
  }

  function handleGalleryPointerDown(event) {
    if (event.pointerType === 'touch') swipeStartRef.current = { x: event.clientX, y: event.clientY };
  }

  function handleGalleryPointerUp(event) {
    if (event.pointerType !== 'touch' || swipeStartRef.current === null) return;
    const deltaX = event.clientX - swipeStartRef.current.x;
    const deltaY = event.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (zoom <= 1 && Math.abs(deltaX) >= 36 && Math.abs(deltaX) > Math.abs(deltaY)) transitionGallery(deltaX < 0 ? 1 : -1);
  }

  function handleDialogKeyDown(event) {
    if (event.key === 'Tab') {
      const focusable = event.currentTarget.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !event.currentTarget.contains(document.activeElement))) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !event.currentTarget.contains(document.activeElement))) {
        event.preventDefault();
        first?.focus();
      }
    }

    if (!imageViewer || (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)))) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      transitionGallery(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      transitionGallery(1);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={imageViewer ? 'modal image-modal' : 'modal'} role="dialog" aria-modal="true" aria-label={imageViewer ? `${imageViewer.project.title} screenshot gallery` : `${project.title} project details`} onKeyDown={handleDialogKeyDown}>
        <button ref={closeButtonRef} type="button" className="modal-close" onClick={onClose} aria-label="Close dialog"><Icon name="fa-xmark" /></button>
        {imageViewer ? (
          <div className="gallery-dialog-content">
            <div className="gallery-dialog-heading">
              <div className="gallery-title">
                <span className="gallery-eyebrow"><span className="status-dot" /> PROJECT SHOWCASE <span>/</span> {imageViewer.project.category.toUpperCase()}</span>
                <h2>{imageViewer.project.title}</h2>
                <p>{galleryItem.label}</p>
              </div>
              <div className="gallery-count-card"><span>SCREEN</span><strong aria-live="polite" aria-atomic="true">{String(imageViewer.index + 1).padStart(2, '0')}<i> / {String(imageViewer.project.gallery.length).padStart(2, '0')}</i></strong></div>
            </div>
            <div className="gallery-progress" role="progressbar" aria-label="Gallery position" aria-valuemin="1" aria-valuemax={imageViewer.project.gallery.length} aria-valuenow={imageViewer.index + 1}>
              {imageViewer.project.gallery.map((item, index) => <span key={`${imageViewer.project.id}-progress-${index}`} className={index <= imageViewer.index ? 'is-filled' : ''} />)}
            </div>
            <div
              className={`image-stage-wrap slide-${slidePhase}`}
              onWheel={handleGalleryWheel}
              onPointerDown={handleGalleryPointerDown}
              onPointerUp={handleGalleryPointerUp}
              onPointerCancel={() => { swipeStartRef.current = null; }}
              style={{
                '--slide-shift': `${slideDirection * 100}px`,
                '--slide-rotate': `${slideDirection * -12}deg`,
                '--entry-shift': `${slideDirection * -90}px`,
                '--entry-rotate': `${slideDirection * 12}deg`,
              }}
            >
              <button type="button" className="gallery-arrow gallery-arrow-prev" onClick={() => transitionGallery(-1)} aria-label={`Previous image: ${imageViewer.project.gallery[(imageViewer.index - 1 + imageViewer.project.gallery.length) % imageViewer.project.gallery.length].label}`} aria-keyshortcuts="ArrowLeft" disabled={imageViewer.project.gallery.length < 2 || slidePhase !== 'idle'}><Icon name="fa-chevron-left" /></button>
              <div className="image-stage">
                <div className="tape-track" aria-label="Project screenshot carousel">
                  {tapeCards.map(({ item, index, offset }) => offset === 0 ? (
                    <div className={`tape-card tape-card-center${item.orientation === 'portrait' ? ' is-portrait' : ''}`} key={`${imageViewer.project.id}-${index}`} aria-current="true">
                      <div className="image-slide-card">
                        <div className="slide-card-topline"><span><i /> SCREEN {String(index + 1).padStart(2, '0')}</span><span>{item.label}</span><Icon name="fa-expand" /></div>
                        <div className="slide-card-image">
                          {item.src ? (
                            <img
                              className={`zoomed-image${zoom > 1 ? ' is-zoomed' : ''}`}
                              src={item.src}
                              alt={item.alt || `${imageViewer.project.title}: ${item.label}`}
                              decoding="async"
                              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
                              onPointerDown={(event) => {
                                if (zoom <= 1) return;
                                event.currentTarget.setPointerCapture(event.pointerId);
                                setDrag({ x: event.clientX - pan.x, y: event.clientY - pan.y });
                              }}
                              onPointerMove={(event) => {
                                if (drag) setPan({ x: event.clientX - drag.x, y: event.clientY - drag.y });
                              }}
                              onPointerUp={() => setDrag(null)}
                              onPointerCancel={() => setDrag(null)}
                              draggable="false"
                            />
                          ) : (
                            <div className="empty-gallery-slot">
                              <span className="empty-slot-icon"><Icon name="fa-image" /></span>
                              <span className="tiny-label">COMING SOON</span>
                              <strong>{item.label}</strong>
                              <p>This screen is still in development. Its screenshot will be added when ready.</p>
                            </div>
                          )}
                        </div>
                        <div className="slide-card-footer"><span>{imageViewer.project.title}</span><span>INTERACTIVE PREVIEW <Icon name="fa-arrow-up-right-from-square" /></span></div>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className={`tape-card ${offset < 0 ? 'tape-card-prev' : 'tape-card-next'}`}
                      key={`${imageViewer.project.id}-${index}`}
                      onClick={() => transitionToGallery(index, offset < 0 ? 1 : -1)}
                      aria-label={`Show ${item.label}`}
                      disabled={slidePhase !== 'idle'}
                    >
                      <span className="tape-side-count">{String(index + 1).padStart(2, '0')} <i>/ {String(imageViewer.project.gallery.length).padStart(2, '0')}</i></span>
                      {item.src ? <img src={item.src} alt="" loading="lazy" decoding="async" /> : <span className="tape-side-empty"><Icon name="fa-image" /></span>}
                      <span className="tape-side-label">{item.label}</span>
                      <span className="tape-side-action"><Icon name="fa-hand-pointer" /></span>
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className="gallery-arrow gallery-arrow-next" onClick={() => transitionGallery(1)} aria-label={`Next image: ${imageViewer.project.gallery[(imageViewer.index + 1) % imageViewer.project.gallery.length].label}`} aria-keyshortcuts="ArrowRight" disabled={imageViewer.project.gallery.length < 2 || slidePhase !== 'idle'}><Icon name="fa-chevron-right" /></button>
              <span className="gallery-scroll-cue"><Icon name="fa-computer-mouse" /> ARROWS, SWIPE OR SCROLL TO SLIDE</span>
            </div>
            <div className="gallery-dialog-tools">
              <div className="zoom-controls" aria-label="Image zoom controls">
                <button type="button" onClick={() => zoomBy(-0.25)} aria-label="Zoom out" disabled={zoom <= 0.75}><Icon name="fa-minus" /></button>
                <span>{Math.round(zoom * 100)}%</span>
                <button type="button" onClick={() => zoomBy(0.25)} aria-label="Zoom in" disabled={zoom >= 3}><Icon name="fa-plus" /></button>
                <button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} aria-label="Reset zoom"><Icon name="fa-arrows-rotate" /> Reset</button>
              </div>
              <span className="gallery-help"><Icon name="fa-wand-magic-sparkles" /> Arrow keys or buttons to slide <i /> Swipe or scroll <i /> Zoom and drag to pan</span>
            </div>
            <div className="gallery-thumbnails" aria-label="Choose a screenshot">
              {imageViewer.project.gallery.map((item, index) => (
                <button type="button" key={`${imageViewer.project.id}-thumb-${index}`} className={imageViewer.index === index ? 'gallery-thumbnail is-current' : 'gallery-thumbnail'} onClick={() => handleThumbnailSelect(index)} aria-label={`${item.src ? 'View' : 'Coming soon:'} ${item.label}`} disabled={slidePhase !== 'idle'}>
                  {item.src ? <img src={item.src} alt="" loading="lazy" decoding="async" /> : <span className="thumbnail-empty"><Icon name="fa-hourglass-half" /></span>}
                  <span className="thumbnail-copy"><i>0{index + 1}</i><span>{item.label}</span></span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <span className="section-index">{project.category.toUpperCase()}</span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <h3>Project highlights</h3>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            {project.link && <a className="button button-primary modal-project-link" href={project.link} target="_blank" rel="noreferrer">Visit project <Icon name="fa-arrow-up-right-from-square" /></a>}
          </>
        )}
      </section>
    </div>
  );
}

function ProjectBrowser({ compact = false }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [imageViewer, setImageViewer] = useState(null);
  const visibleProjects = useMemo(() => {
    const search = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === 'all' || project.category.toLowerCase().includes(category);
      const searchable = [project.title, project.category, project.summary, ...project.tags].join(' ').toLowerCase();
      return matchesCategory && (!search || searchable.includes(search));
    });
  }, [category, query]);
  const closeDialog = () => {
    setSelectedProject(null);
    setImageViewer(null);
  };

  return (
    <>
      {!compact && (
        <div className="project-tools">
          <label className="search-box"><Icon name="fa-magnifying-glass" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or skills" aria-label="Search projects" /></label>
          <div className="filter-group" aria-label="Filter projects by type">
            {[['all', 'All work'], ['student', 'Student systems'], ['capstone', 'Capstone Project'], ['facility', 'Facility Booking']].map(([value, label]) => (
              <button type="button" key={value} onClick={() => setCategory(value)} className={category === value ? 'filter-button selected' : 'filter-button'} aria-pressed={category === value}>{label}</button>
            ))}
          </div>
        </div>
      )}
      <ProjectGrid
        items={compact ? projects.slice(0, 3) : visibleProjects}
        onSelect={setSelectedProject}
        onPreview={(project, index) => setImageViewer({ project, index })}
      />
      <ProjectDialog
        project={selectedProject}
        imageViewer={imageViewer}
        onClose={closeDialog}
        onImageChange={(index) => setImageViewer((current) => current ? { ...current, index } : current)}
      />
    </>
  );
}

function Timeline() {
  const categories = [...new Set(journey.map((item) => item.type))];

  return (
    <div className="journey-categories">
      {categories.map((category) => {
        const items = journey.filter((item) => item.type === category);

        return (
          <section className="journey-category" key={category} aria-labelledby={`journey-${category.toLowerCase()}`}>
            <div className="journey-category-heading">
              <h2 id={`journey-${category.toLowerCase()}`}>{category.toLowerCase()}</h2>
              <span>{String(items.length).padStart(2, '0')} {items.length === 1 ? 'ENTRY' : 'ENTRIES'}</span>
            </div>
            <div className="timeline">
              {items.map((item) => (
                <article className="timeline-item" key={`${item.period}-${item.title}`}>
                  <span className="timeline-period">{item.period}</span>
                  <div className="timeline-card panel"><span className="tiny-label">{item.type}</span><h2>{item.title}</h2><p className="timeline-place">{item.place}</p><p>{item.detail}</p></div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
/* Home page */
export function HomePage() {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> BACHELOR OF INFORMATION SCIENCE · UiTM</div>
          <p className="hero-kicker">People, processes & technology.</p>
          <h1>Building systems that make <span data-text="work make sense.">work make sense.</span></h1>
          <p className="hero-description">I’m Abdul Khaliq, an Information Science student combining institutional records experience, data analytics, database design, and system development to support real operational needs.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">Explore my work <Icon name="fa-arrow-right" /></Link>
            <Link className="button button-quiet" to="/contact">Let’s connect <Icon name="fa-arrow-right" /></Link>
          </div>
          <SocialLinks compact />
          <div className="hero-note"><span>01 / 06</span><span>EXPLORE THE PORTFOLIO</span><span className="note-line" /></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><img src={publicAsset('Img/Abdul_khaliq.webp')} alt="Portrait of Abdul Khaliq" width="1100" height="1556" fetchPriority="high" decoding="async" /><div className="portrait-caption"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div></div>
          <div className="floating-card"><span className="floating-index">CURRENT FOCUS</span><strong>From records<br />to insight.</strong><span>Data · BI · System Design</span></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        </div>
      </section>
      <section className="metrics section-wrap" aria-label="Portfolio highlights">
        <div><strong>2</strong><span>Featured projects</span></div><div><strong>2025</strong><span>Institutional internship</span></div><div><strong>3.47</strong><span>Current CGPA</span></div><div><strong>6</strong><span>Core skill areas</span></div>
      </section>
      <section className="content-section section-wrap">
        <div className="section-heading section-heading-row"><div><span className="section-index">A QUICK INTRODUCTION</span><h2>Curiosity became <em>a method.</em></h2></div><p>I make organizational processes visible, question the friction, and shape systems people can actually use.</p></div>
        <ApproachShowcase statement="Every organization has a hidden architecture: handoffs, rules, records, and decisions. I’m interested in making them work better together." showLink />
      </section>
      <section className="content-section section-wrap"><div className="section-heading section-heading-row"><div><span className="section-index">A FEW THINGS I’VE BUILT</span><h2>Selected <em>work.</em></h2></div><Link className="text-link" to="/projects">All projects <Icon name="fa-arrow-right" /></Link></div><ProjectBrowser compact /></section>
      <section className="content-section section-wrap"><div className="section-heading section-heading-row"><div><span className="section-index">A SNAPSHOT OF MY TOOLKIT</span><h2>Systems thinking, <em>practical tools.</em></h2></div><Link className="text-link" to="/skills">Explore skills <Icon name="fa-arrow-right" /></Link></div><SkillGrid limit={3} /></section>
    </>
  );
}
/* About page */
export function AboutPage() {
  return (
    <section className="route-page section-wrap">
      <PageHeading index="01" eyebrow="ABOUT" title="Curiosity became" accent="a method." description="I’m an Information Science student with institutional records experience and hands-on skills in data analytics, database design, system architecture, and web development." />
      <div className="about-grid">
        <ApproachShowcase statement="I make organizational architecture visible: map the process, question the friction, and shape a system people can actually use." compact />
        <div className="principles">
          <article className="principle panel"><span className="principle-icon"><Icon name="fa-diagram-project" /></span><div><h2>Connected by design</h2><p>Bringing people, platforms, and information together into a cohesive experience.</p></div></article>
          <article className="principle panel"><span className="principle-icon"><Icon name="fa-database" /></span><div><h2>Data with purpose</h2><p>Protecting the meaning in data while making it useful for decisions and action.</p></div></article>
          <article className="principle panel"><span className="principle-icon"><Icon name="fa-shield-halved" /></span><div><h2>Reliable by practice</h2><p>Using governance to create clarity, accountability, and dependable systems.</p></div></article>
        </div>
      </div>
      <div className="about-photo panel"><img src={publicAsset('Img/Abdul_khaliq.webp')} alt="Abdul Khaliq" width="1100" height="1556" loading="lazy" decoding="async" /><div><span className="tiny-label">CURRENT FOCUS</span><h2>From records<br />to insight.</h2><p>Database design · Power BI · System architecture</p></div></div>
    </section>
  );
}

export function SkillsPage() {
  return <section className="route-page section-wrap"><PageHeading index="02" eyebrow="TOOLKIT" title="Systems thinking," accent="practical tools." description="Data, database design, business intelligence, web development, and information system methods." /><SkillGrid /></section>;
}

export function ProjectsPage() {
  return <section className="route-page section-wrap"><PageHeading index="03" eyebrow="SELECTED WORK" title="Built around" accent="real needs." description="Student projects exploring how thoughtful information systems can make everyday services easier to use." /><ProjectBrowser /></section>;
}

export function JourneyPage() {
  return <section className="route-page section-wrap"><PageHeading index="04" eyebrow="THE JOURNEY" title="Learning by" accent="connecting dots." description="Education, institutional experience, and leadership that support practical information systems work." /><Timeline /></section>;
}

export function ContactPage() {
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('Abdkhaliq89@gmail.com');
      setToast('Email copied to clipboard');
    } catch {
      setToast('Clipboard unavailable. Email: Abdkhaliq89@gmail.com');
    }
  }

  return (
    <section className="contact-section route-page section-wrap">
      <div className="contact-copy">
        <span className="section-index">05 / GET IN TOUCH</span>
        <h1>Good systems start<br />with <em>a conversation.</em></h1>
        <p>Seeking a 24-week internship from 15 February to 30 July 2027, and open to information systems, data, and system development opportunities.</p>
        <button type="button" className="email-copy" onClick={copyEmail}><Icon name="fa-envelope" /><span>abdkhaliq89@gmail.com</span><Icon name="fa-copy" /></button>
        <div className="contact-location"><Icon name="fa-location-dot" /> Kuching, Sarawak · UiTM Puncak Perdana, Selangor</div>
        <SocialLinks />
      </div>
      <form className="contact-form panel" action="https://formspree.io/f/mgaonnek" method="POST">
        <div className="form-row"><label>Your name<input type="text" name="name" autoComplete="name" placeholder="Name" required /></label><label>Your email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
        <label>Subject<input type="text" name="_subject" placeholder="What would you like to discuss?" required /></label>
        <label>Message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required /></label>
        <button className="button button-primary submit-button" type="submit">Send a message <Icon name="fa-arrow-up-right-from-square" /></button>
        <p className="form-note">This form is sent securely through Formspree.</p>
      </form>
      {toast && <div className="toast" role="status">{toast}</div>}
    </section>
  );
}
