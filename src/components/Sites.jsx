export default function Places({ title, sites, fallbackText, onSelectSite}) {
  return (
    <section className="site-category">
      <h2>{title}</h2>
      {sites.length === 0 && <p className='fallback-text'>{fallbackText}</p>}
      {sites.length > 0 && (
        <ul className="places">
          {sites.map((place) => (
            <li key={place.id} className="place-item">
              <button onClick={() => onSelectSite(place.id, place.siteSrc)}>
                <img src={place.image.src} alt={place.image.alt} />
                <h3>{place.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
