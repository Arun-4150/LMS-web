import React, { useRef, useEffect } from "react";
import { testimonialStyles } from "../assets/dummyStyles";
import testimonials from "../assets/dummyTestimonial";
import { BadgeCheck, CalendarDays, MessageSquareQuote } from "lucide-react";

const Testimonial = () => {
  const cardRef = useRef([]);

  const isPointerDevice = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(pointer:fine)").matches;

  const onMouseMove = (e, el) => {
    if (!el || !isPointerDevice()) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const px = (x - 0.5) * 2;
    const py = (y - 0.5) * 2;

    const rotateMax = 10;
    const translateMax = 8;

    const rx = -py * rotateMax;
    const ry = px * rotateMax;
    const tx = px * translateMax;
    const ty = py * translateMax;

    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`;

    const avatar = el.querySelector(".avatar-container");
    const quote = el.querySelector(".quote-icon");
    const badge = el.querySelector(".course-badge");

    if (avatar) avatar.style.transform = `translate3d(${tx * 0.3}px, ${ty * 0.3}px, 20px)`;
    if (quote && window.innerWidth >= 640)
      quote.style.transform = `translate3d(${tx * 0.5}px, ${ty * 0.5}px, 40px) rotate(${ry * 2}deg)`;
    if (badge) badge.style.transform = `translate3d(${tx * 0.2}px, ${ty * 0.2}px, 30px)`;
  };

  const onMouseLeave = (el) => {
    if (!el || !isPointerDevice()) return;

    el.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)`;
    el.style.transition = "transform 600ms cubic-bezier(.23,1,.32,1)";

    const avatar = el.querySelector(".avatar-container");
    const quote = el.querySelector(".quote-icon");
    const badge = el.querySelector(".course-badge");

    [avatar, quote, badge].forEach((elem) => {
      if (elem) {
        elem.style.transform = "translate3d(0,0,0)";
        elem.style.transition = "transform 600ms cubic-bezier(.23,1,.32,1)";
      }
    });

    setTimeout(() => {
      el.style.transition = "";
      [avatar, quote, badge].forEach((elem) => elem && (elem.style.transition = ""));
    }, 650);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("card-visible");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    cardRef.current.forEach((c) => c && obs.observe(c));
    return () => obs.disconnect();
  }, []);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`${testimonialStyles.star} ${
          i < Math.floor(rating) ? testimonialStyles.starActive : testimonialStyles.starInactive
        }`}
        viewBox="0 0 24 24"
      >
        <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z" />
      </svg>
    ));

  return (
    <section className={testimonialStyles.section}>
      <div className={testimonialStyles.container}>
        <div className={testimonialStyles.badge}>
          <div className={testimonialStyles.badgeDot}></div>
          <span className={testimonialStyles.badgeText}>Student Testimonials</span>
        </div>

        <h2 className={testimonialStyles.title}>
          <span className={testimonialStyles.titleGradient}>Voice of Success</span>
        </h2>

        <p className={testimonialStyles.subtitle}>
          Discover how our learners transformed their careers with hands-on projects and expert mentorship.
        </p>

        <div className={testimonialStyles.grid}>
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={testimonialStyles.cardWrapper}
              onMouseMove={(e) => onMouseMove(e, cardRef.current[i])}
              onMouseLeave={() => onMouseLeave(cardRef.current[i])}
            >
              <div className={testimonialStyles.glowBorder}></div>
              <div className={testimonialStyles.backgroundPattern}></div>
              <div className={testimonialStyles.floatingElement1}></div>
              <div className={testimonialStyles.floatingElement2}></div>

              <article
                ref={(el) => (cardRef.current[i] = el)}
                className={testimonialStyles.card}
                style={{ boxShadow: testimonialStyles.cardShadow }}
              >
                {/* Course badge */}
                <div className={`${testimonialStyles.courseBadge} course-badge`}>
                  <div className={testimonialStyles.courseBadgeDot}></div>
                  <span className={testimonialStyles.courseBadgeText}>{t.course}</span>
                </div>

                {/* Quote icon */}
                <div className={`${testimonialStyles.quoteIcon} quote-icon`}>
                  <MessageSquareQuote className={testimonialStyles.quoteIconSvg} />
                </div>

                <div className={testimonialStyles.content}>
                  {/* Avatar */}
                  <div className={`${testimonialStyles.avatarContainer} avatar-container`}>
                    <div className={testimonialStyles.avatarWrapper}>
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className={testimonialStyles.avatarImage}
                        loading="lazy"
                      />
                    </div>
                    <div className={testimonialStyles.avatarGlow}></div>
                  </div>

                  {/* User info */}
                  <div className={testimonialStyles.userInfo}>
                    <div className={testimonialStyles.userHeader}>
                      <div className="min-w-0">
                        <h3 className={testimonialStyles.userName}>{t.name}</h3>
                        <p className={testimonialStyles.userRole}>{t.role}</p>
                      </div>

                      <div className={testimonialStyles.ratingContainer}>
                        <div className={testimonialStyles.starsContainer}>
                          {renderStars(t.rating)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <blockquote className={testimonialStyles.message}>
                  <span className={testimonialStyles.quoteMark}></span>
                  {t.message}
                  <span className={testimonialStyles.quoteMark}></span>
                </blockquote>

                {/* Footer */}
                <div className={testimonialStyles.footer}>
                  <div className={testimonialStyles.verified}>
                    <BadgeCheck className={testimonialStyles.verifiedIcon} />
                    <span>Verified Student</span>
                  </div>

                  <div className={testimonialStyles.date}>
                    <CalendarDays className={testimonialStyles.dateIcon} />
                    <span>2025</span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
