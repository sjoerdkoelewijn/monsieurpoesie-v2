import { useEffect, useState } from 'react';

export type MenuItem = { label: string; pad: string };

type Props = {
  items: MenuItem[];
  /** 'licht' = witte hamburgerlijnen (op foto), 'donker' = donkere lijnen (op lichte pagina). */
  theme?: 'licht' | 'donker';
};

export default function SiteMenu({ items, theme = 'licht' }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`mp-burger${theme === 'donker' ? ' mp-burger--dark' : ''}`}
        aria-label="Menu openen"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <span className="mp-burger__line" />
        <span className="mp-burger__line" />
      </button>

      <div
        className={`mp-menu${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigatie"
        aria-hidden={!open}
      >
        <button
          type="button"
          className="mp-menu__close"
          aria-label="Menu sluiten"
          onClick={() => setOpen(false)}
        >
          &times;
        </button>
        <a className="mp-menu__link" href="/" onClick={() => setOpen(false)}>
          Gedichten
        </a>
        {items.map((item) => (
          <a
            key={item.pad}
            className="mp-menu__link"
            href={item.pad}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
