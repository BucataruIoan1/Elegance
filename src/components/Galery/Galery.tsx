import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BackButton from '../shared/BackButton/BackButton';
import './Galery.css';

type GaleryVariant = 'preview' | 'full';
type GaleryGroup = 'coafura' | 'machiaj';

type GaleryImage = {
  src: string;
  alt: string;
  category: string;
  group: GaleryGroup;
  portrait?: boolean;
  objectPosition?: string;
};

const toTitle = (name: string) =>
  name
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const imagePositionOverrides: Record<string, string> = {
  Image_1_Coafura: 'center top',
  Image_2_Coafura: '100% 50%',
};

const makeImagesFromGlob = (mods: Record<string, string>, group: GaleryGroup): GaleryImage[] => {
  return Object.entries(mods)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, src]) => {
      const filename = path.split('/').pop() ?? '';
      const nameWithoutExt = filename.replace(/\.[^.]+$/, '');
      const pretty = toTitle(filename);
      const category = group === 'machiaj' ? 'Machiaj' : 'Coafură';
      const alt = `${category} — ${pretty}`;
      return { src, alt, category, group, objectPosition: imagePositionOverrides[nameWithoutExt] };
    });
};

const images: GaleryImage[] = [
  ...makeImagesFromGlob(
    import.meta.glob('../../assets/coafura/*.{jpg,jpeg,png,webp}', {
      eager: true,
      import: 'default',
    }) as Record<string, string>,
    'coafura',
  ),
  ...makeImagesFromGlob(
    import.meta.glob('../../assets/machiaj/*.{jpg,jpeg,png,webp}', {
      eager: true,
      import: 'default',
    }) as Record<string, string>,
    'machiaj',
  ),
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
};

const Galery: React.FC<{ variant?: GaleryVariant }> = ({ variant = 'preview' }) => {
  const isFull = variant === 'full';
  const [activeGroup, setActiveGroup] = React.useState<GaleryGroup>('coafura');

  const groupCounts = React.useMemo(
    () => ({
      coafura: images.filter((img) => img.group === 'coafura').length,
      machiaj: images.filter((img) => img.group === 'machiaj').length,
    }),
    [],
  );

  const shownImages = React.useMemo(() => {
    if (!isFull) {
      const hair = images.filter((img) => img.group === 'coafura').slice(0, 4);
      const makeup = images.filter((img) => img.group === 'machiaj').slice(0, 5);
      return [...hair, ...makeup];
    }
    return images.filter((img) => img.group === activeGroup);
  }, [activeGroup, isFull]);

  return (
    <section className={isFull ? 'galery-section galery-section-full' : 'galery-section galery-section-preview'}>
      <div className="galery-container">
        {isFull && (
          <BackButton />
        )}
        <motion.h2
          className="galery-heading"
          initial={fadeUp.initial}
          whileInView={fadeUp.whileInView}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          Galerie
        </motion.h2>

        <motion.p
          className="galery-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          O selecție din lucrările noastre — fiecare imagine este o poveste de transformare.
        </motion.p>

        {isFull && (
          <div className="galery-tabs" role="tablist" aria-label="Categorie galerie">
            <button
              type="button"
              className={activeGroup === 'coafura' ? 'galery-tab galery-tab-active' : 'galery-tab'}
              onClick={() => setActiveGroup('coafura')}
              role="tab"
              aria-selected={activeGroup === 'coafura'}
            >
              Coafură ({groupCounts.coafura})
            </button>
            <button
              type="button"
              className={activeGroup === 'machiaj' ? 'galery-tab galery-tab-active' : 'galery-tab'}
              onClick={() => setActiveGroup('machiaj')}
              role="tab"
              aria-selected={activeGroup === 'machiaj'}
            >
              Machiaj ({groupCounts.machiaj})
            </button>
          </div>
        )}

        <div className="galery-grid">
          {shownImages.map((img, i) => (
            <motion.div
              key={`${img.category}-${i}`}
              className={img.portrait ? 'galery-item portrait' : 'galery-item'}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.12, duration: 0.8 }}
              viewport={{ once: true, amount: 0.35 }}
            >
              <img
                className="galery-img"
                src={img.src}
                alt={img.alt}
                loading="lazy"
                style={img.objectPosition ? { objectPosition: img.objectPosition } : undefined}
              />
              <div className="galery-overlay">
                <span className="galery-category">{img.category}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {!isFull && (
          <div className="galery-footer">
            <Link to="/galery" className="galery-link">
              Vezi toată galeria
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Galery;
