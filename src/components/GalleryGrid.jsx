function GalleryGrid({ items, onOpenImage }) {
  return (
    <div className="gallery-grid">
      {items.map((item) => (
        <article className="gallery-card" key={item.id}>
          <button className="gallery-card__media" type="button" onClick={() => onOpenImage(item)}>
            <img src={item.images[0]} alt={item.title} loading="lazy" />
          </button>
          <div className="gallery-card__body">
            <div>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>
            <button className="button button--secondary" type="button" onClick={() => onOpenImage(item)}>
              View Design
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default GalleryGrid;
