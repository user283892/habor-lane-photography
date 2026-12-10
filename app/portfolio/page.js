import GalleryGrid from '../../components/GalleryGrid';
import { portfolio, categories } from '../../data/portfolio';

export const metadata = {
  title: 'Portfolio · Harbor Lane Photography',
};

export default function PortfolioPage() {
  return (
    <section className="section">
      <h1>Portfolio</h1>
      <p className="muted">A selection of recent work. Tap a category to filter.</p>
      <GalleryGrid items={portfolio} categories={categories} />
    </section>
  );
}
