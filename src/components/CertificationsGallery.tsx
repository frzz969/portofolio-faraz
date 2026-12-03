import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type CredentialCategory = 'certification' | 'experience' | 'organization';

export interface CredentialItem {
  id: string;
  category: CredentialCategory;
  title: string;
  issuer: string;
  period: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  fullImage?: string;
  documentUrl?: string;
  credentialId?: string;
  verificationUrl?: string;
  aspect: 'portrait' | 'landscape';
  summary: string;
}

interface Filter {
  id: 'all' | CredentialCategory;
  label: string;
  count: number;
}

interface Props {
  items: CredentialItem[];
  filters: ReadonlyArray<Filter>;
  base?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function wrapIndex(index: number, length: number) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

function shortestOffset(index: number, active: number, length: number) {
  const raw = index - active;
  if (length <= 1) return 0;
  let diff = raw;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export default function CertificationsGallery({ items, filters, base = '' }: Props) {
  const reduce = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<Filter['id']>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [modalItem, setModalItem] = useState<CredentialItem | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pointerRef = useRef<{ x: number; y: number; id: number } | null>(null);
  const draggedRef = useRef(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter((item) => item.category === activeFilter);
  }, [items, activeFilter]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)');
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (activeIndex > filtered.length - 1) setActiveIndex(0);
  }, [activeIndex, filtered.length]);

  const count = filtered.length;
  const active = filtered.length ? filtered[wrapIndex(activeIndex, filtered.length)] : null;

  const go = useCallback((next: number) => {
    if (!count) return;
    setActiveIndex(wrapIndex(next, count));
  }, [count]);

  const next = useCallback(() => go(activeIndex + 1), [activeIndex, go]);
  const prev = useCallback(() => go(activeIndex - 1), [activeIndex, go]);

  useEffect(() => {
    if (reduce || isPaused || isDragging || modalItem || count < 2) return;
    const id = window.setInterval(() => {
      setActiveIndex((current) => wrapIndex(current + 1, count));
    }, 7000);
    return () => window.clearInterval(id);
  }, [count, isDragging, isPaused, modalItem, reduce]);

  useEffect(() => {
    if (!modalItem) return;
    setZoomed(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalCloseRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setModalItem(null);
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = modalCloseRef.current?.closest('[role="dialog"]') as HTMLElement | null;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      lastTriggerRef.current?.focus?.();
    };
  }, [modalItem]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (modalItem || count < 2) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); next(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); prev(); }
    if (event.key === 'Home') { event.preventDefault(); go(0); }
    if (event.key === 'End') { event.preventDefault(); go(count - 1); }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (count < 2) return;
    if (event.button !== 0) return;
    pointerRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    draggedRef.current = false;
    setIsDragging(true);
    setDragX(0);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!draggedRef.current && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      draggedRef.current = true;
      viewportRef.current?.setPointerCapture?.(event.pointerId);
    }
    if (draggedRef.current) setDragX(dx);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    pointerRef.current = null;
    setIsDragging(false);
    setDragX(0);
    if (draggedRef.current && Math.abs(dx) > 48) {
      if (dx < 0) next();
      else prev();
    }
    window.setTimeout(() => { draggedRef.current = false; }, 0);
  };

  const cancelDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    pointerRef.current = null;
    setIsDragging(false);
    setDragX(0);
    draggedRef.current = false;
  };

  const openModal = (item: CredentialItem, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setModalItem(item);
  };

  const resolveSrc = (src?: string) => {
    if (!src) return '';
    if (/^https?:\/\//.test(src)) return src;
    const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
    return `${cleanBase}${src.startsWith('/') ? src : `/${src}`}`;
  };

  return (
    <div
      className="cg"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
      }}
    >
      <div className="cg__filters" role="group" aria-label="Credential filters">
        {filters.map((filter) => {
          const selected = filter.id === activeFilter;
          return (
            <button
              key={filter.id}
              type="button"
              className="cg__filter"
              aria-pressed={selected}
              onClick={() => setActiveFilter(filter.id)}
            >
              <span>{filter.label}</span>
              <span className="cg__filter-count">({filter.count})</span>
            </button>
          );
        })}
      </div>

      <div
        ref={viewportRef}
        className="cg__viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Credential gallery"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={cancelDrag}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="cg__stage" aria-live="off">
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((item, index) => {
              const offset = shortestOffset(index, wrapIndex(activeIndex, count), count);
              const abs = Math.abs(offset);
              const visible = abs <= 1;
              const isActive = offset === 0;
              const dragInfluence = isDragging ? Math.max(-24, Math.min(24, dragX * 0.06)) : 0;
              const rotateY = offset * -28 + (isActive ? dragInfluence * 0.15 : 0);
              const cardOffset = isMobile ? 250 : 340;
              const x = offset * cardOffset + (visible ? dragInfluence : 0);
              const z = isActive ? 140 : 0;
              const scale = isActive ? 1 : 0.82;
              const opacity = isActive ? 1 : 0.55;
              const blur = isActive ? 0 : 0.2;
              return (
                <motion.article
                  key={item.id}
                  className="cg__card"
                  data-active={isActive}
                  data-aspect={item.aspect}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  animate={{
                    opacity: visible ? opacity : 0,
                    x,
                    z,
                    rotateY,
                    scale,
                    y: isActive ? [0, -4, 0] : 0,
                    filter: `blur(${blur}px)`,
                  }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  transition={reduce ? { duration: 0 } : {
                    duration: isDragging ? 0 : 0.72,
                    ease: EASE,
                    y: isActive && !reduce ? { duration: 5.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 },
                  }}
                  style={{
                    zIndex: 20 - abs,
                    pointerEvents: visible ? 'auto' : 'none',
                  }}
                >
                  <button
                    type="button"
                    className="cg__card-hit"
                    onClick={(event) => {
                      if (draggedRef.current) return;
                      if (!isActive) { go(index); return; }
                      openModal(item, event.currentTarget);
                    }}
                    aria-label={isActive ? `Open ${item.title} details` : `Focus ${item.title}`}
                  >
                    <div className="cg__frame">
                      <div className="cg__frame-inner">
                        <img
                          src={resolveSrc(item.image)}
                          alt={item.imageAlt}
                          loading={isActive ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                          className="cg__image"
                        />
                      </div>
                      <div className="cg__frame-shine" aria-hidden="true" />
                    </div>
                    <div className="cg__reflection" aria-hidden="true">
                      <div className="cg__reflection-inner">
                        <img src={resolveSrc(item.image)} alt="" loading="lazy" decoding="async" draggable={false} />
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="cg__controls">
          <button type="button" className="cg__nav" onClick={prev} aria-label="Previous credential" disabled={count < 2}>
            <span aria-hidden="true">&#8592;</span>
          </button>
          <div className="cg__dots" role="group" aria-label="Credential position">
            {filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="cg__dot"
                aria-label={`Show ${item.title}`}
                aria-pressed={index === wrapIndex(activeIndex, count)}
                data-active={index === wrapIndex(activeIndex, count)}
                onClick={() => go(index)}
              />
            ))}
          </div>
          <button type="button" className="cg__nav" onClick={next} aria-label="Next credential" disabled={count < 2}>
            <span aria-hidden="true">&#8594;</span>
          </button>
        </div>
      </div>

      <div className="cg__meta" aria-live="polite">
        {active ? (
          <div className="cg__meta-inner" key={active.id}>
            <p className="cg__meta-kicker">{active.categoryLabel}</p>
            <h3 className="cg__meta-title">{active.title}</h3>
            <p className="cg__meta-sub">{active.issuer} · {active.period}</p>
            <p className="cg__meta-summary">{active.summary}</p>
            <div className="cg__meta-actions">
              {active.credentialId ? <span className="cg__meta-id">ID: {active.credentialId}</span> : null}
              {active.verificationUrl ? (
                <a className="cg__meta-link" href={active.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential</a>
              ) : null}
              {active.documentUrl ? (
                <a className="cg__meta-link" href={resolveSrc(active.documentUrl)} target="_blank" rel="noopener noreferrer">Open document</a>
              ) : null}
            </div>
          </div>
        ) : (
          <p className="cg__meta-empty">No items in this filter.</p>
        )}
      </div>

      <AnimatePresence>
        {modalItem ? (
          <motion.div
            className="cg-modal"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            onClick={(event) => { if (event.target === event.currentTarget) setModalItem(null); }}
          >
            <motion.div
              className="cg-modal__dialog"
              role="dialog"
              aria-modal="true"
              aria-label={`${modalItem.title} detail`}
              initial={reduce ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
            >
              <div className="cg-modal__head">
                <div>
                  <p className="cg-modal__kicker">{modalItem.categoryLabel}</p>
                  <h3 className="cg-modal__title">{modalItem.title}</h3>
                  <p className="cg-modal__sub">{modalItem.issuer} · {modalItem.period}</p>
                </div>
                <button ref={modalCloseRef} type="button" className="cg-modal__close" onClick={() => setModalItem(null)} aria-label="Close dialog">
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              <div className="cg-modal__body">
                <figure className={`cg-modal__figure ${zoomed ? 'is-zoomed' : ''}`}>
                  <img
                    src={resolveSrc(modalItem.fullImage || modalItem.image)}
                    alt={modalItem.imageAlt}
                    className="cg-modal__image"
                  />
                </figure>
                <div className="cg-modal__info">
                  <p>{modalItem.summary}</p>
                  {modalItem.credentialId ? <p className="cg-modal__id">Credential ID: {modalItem.credentialId}</p> : null}
                  <div className="cg-modal__links">
                    <button type="button" className="cg-modal__zoom" onClick={() => setZoomed((v) => !v)} aria-pressed={zoomed}>
                      {zoomed ? 'Zoom out' : 'Zoom in'}
                    </button>
                    {modalItem.verificationUrl ? <a href={modalItem.verificationUrl} target="_blank" rel="noopener noreferrer">Verify credential</a> : null}
                    {modalItem.documentUrl ? <a href={resolveSrc(modalItem.documentUrl)} target="_blank" rel="noopener noreferrer">Open document</a> : null}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
