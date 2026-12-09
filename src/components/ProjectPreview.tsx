import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

type Item = {
  id: string;
  title: string;
  meta: string;
  image: string;
  href: string;
  summary?: string;
  tags?: string[];
};

const joinBase = (base: string, path: string) => {
  const basePrefix = base === '/' ? '' : base.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return `${basePrefix}/${cleanPath}`;
};

/**
 * Stage carousel yang bisa digeser kiri/kanan (drag mouse + swipe sentuh),
 * dengan dot dan keyboard sebagai jalur alternatif. Kartu aktif scale 1,
 * tetangga 0.68/0.5. R-30: hanya pola interaksi (geser + preview + ringkasan)
 * yang dipakai; warna, font, dan token tetap oceanic Faras, bukan Vercel/Dannys.
 */
export default function ProjectPreview({ items, base }: { items: Item[]; base: string }) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState<{ x: number; dx: number } | null>(null);
  const pointer = useRef<{ x: number; id: number } | null>(null);
  const dragged = useRef(false);
  // R-39: pointer capture hanya saat drag terdeteksi, supaya klik pada <a>
  // tidak dialihkan ke viewport dan navigasi native tetap bekerja.
  const viewport = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const count = items.length;

  const go = (next: number) => setIndex(((next % count) + count) % count);

  const onKeyDown = (event: React.KeyboardEvent) => {
    dragged.current = false;
    if (count < 2) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); }
    else if (event.key === 'Home') { event.preventDefault(); go(0); }
    else if (event.key === 'End') { event.preventDefault(); go(count - 1); }
  };

  const onDown = (event: React.PointerEvent) => {
    if (count < 2) return;
    pointer.current = { x: event.clientX, id: event.pointerId };
    dragged.current = false;
    viewport.current = event.currentTarget as HTMLElement;
    setDrag({ x: event.clientX, dx: 0 });
  };
  const onMove = (event: React.PointerEvent) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return;
    const dx = event.clientX - pointer.current.x;
    if (Math.abs(dx) > 8) {
      if (!dragged.current) {
        dragged.current = true;
        viewport.current?.setPointerCapture?.(event.pointerId);
      }
    }
    setDrag({ x: pointer.current.x, dx });
  };
  const onUp = (event: React.PointerEvent) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return;
    const dx = event.clientX - pointer.current.x;
    pointer.current = null;
    viewport.current = null;
    setDrag(null);
    if (Math.abs(dx) < 40) return;
    go(dx < 0 ? index + 1 : index - 1);
  };
  const onCancel = (event: React.PointerEvent) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return;
    pointer.current = null;
    viewport.current = null;
    setDrag(null);
    dragged.current = false;
  };
  const offsetOf = (i: number) => {
    const delta = i - index;
    if (delta > count / 2) return delta - count;
    if (delta < -count / 2) return delta + count;
    return delta;
  };

  const dragPercent = drag ? Math.max(-12, Math.min(12, (drag.dx / 480) * 12)) : 0;

  return (
    <div className="pp-stage" id="project-stage" role="group" aria-roledescription="carousel" aria-label="Project previews">
      <div
        className="pp-stage__viewport"
        tabIndex={0}
        aria-label="Project previews"
        onKeyDown={onKeyDown}
        data-dragging={drag ? 'true' : 'false'}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onCancel}
      >
        {items.map((item, i) => {
          const offset = offsetOf(i);
          const distance = Math.abs(offset);
          const hidden = distance > 1;
          const shift = drag && distance <= 1 ? dragPercent : 0;
          // R-39: nav asli, bukan div role=link + window.location.assign.
          // Drag menekan navigasi native, klik biasa tetap membuka href.
          return (
            <a
              key={item.id}
              className="pp-stage__card"
              data-id={item.id}
              data-active={distance === 0}
              href={item.href}
              draggable={false}
              aria-hidden={hidden}
              tabIndex={hidden ? -1 : 0}
              aria-label={`${item.title}, ${item.meta}`}
              onClick={(event) => {
                if (dragged.current) {
                  event.preventDefault();
                  dragged.current = false;
                }
              }}
              style={
                {
                  '--pp-x': `calc(${offset * 62}% + ${shift}%)`,
                  '--pp-scale': distance === 0 ? 1 : distance === 1 ? 0.68 : 0.5,
                  '--pp-opacity': distance === 0 ? 1 : distance === 1 ? 0.5 : 0,
                  '--pp-z': String(count - distance),
                  pointerEvents: hidden ? 'none' : 'auto',
                } as React.CSSProperties
              }
            >
              <img
                src={joinBase(base, item.image)}
                alt=""
                width="1440"
                height="900"
                loading={distance === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
              <span className="pp-stage__caption">
                <span className="pp-stage__caption-line">
                  <span className="pp-stage__title">{item.title}</span>
                  <span className="pp-stage__meta">{item.meta}</span>
                </span>
                {/* R-31: ringkasan hanya di kartu aktif supaya carousel tetap jadi fokus. */}
                {distance === 0 && item.summary ? (
                  <span className="pp-stage__summary">{item.summary}</span>
                ) : null}
                {/* R-31: tag stack dipakai sebagai pengganti daftar teknologi panjang. */}
                {distance === 0 && item.tags && item.tags.length > 0 ? (
                  <span className="pp-stage__tags">
                    {item.tags.map((tag) => (
                      <span className="pp-stage__tag" key={tag}>{tag}</span>
                    ))}
                  </span>
                ) : null}
              </span>
            </a>
          );
        })}
      </div>

      <div className="pp-stage__controls">
        <button type="button" className="pp-stage__nav" onClick={() => go(index - 1)} aria-label="Previous project">←</button>
        {/* Paginasi sederhana: tombol biasa + aria-pressed, bukan tablist tanpa
            pola tab penuh. Keyboard panah/Home/End tetap di viewport, target 44px. */}
        <div className="pp-stage__dots" role="group" aria-label="Pilih project">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === index}
              aria-label={`Show ${item.title}`}
              className="pp-stage__dot"
              data-active={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="pp-stage__nav" onClick={() => go(index + 1)} aria-label="Next project">→</button>
      </div>
      <p className="sr-only" aria-live="polite">{items[index]?.title}</p>
      {reduce ? null : <span className="pp-stage__hint mono" aria-hidden="true">Geser kiri/kanan atau tekan ← →</span>}
    </div>
  );
}
