import photos from "../photos.js";

export default function Gallery() {
  return (
    <section className="container">
      <h2 className="section-heading">A few favourite moments</h2>
      {photos.length === 0 ? (
        <p className="gallery__empty">
          No photos yet — add some in <code>client/src/photos.js</code> and{" "}
          <code>client/public/photos/</code>.
        </p>
      ) : (
        <div className="gallery">
          {photos.map((p, i) => (
            <figure className="gallery__frame" key={p.file + i}>
              <img className="gallery__photo" src={`/photos/${p.file}`} alt={p.caption || ""} loading="lazy" />
              {p.caption && <figcaption className="gallery__caption">{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
