import herobg from "../images/herobg.jpeg"

export default function NavBack() {
  return (
    <div className="kfc-hero" aria-label="KFC promotional hero">
      <div className="kfc-hero__content">
        <img
          className="kfc-hero__logo"
          src={herobg}
          alt="KFC logo"
          width={128}
          height={128}
          loading="lazy"
          decoding="async"
        />
        <h1 className="kfc-hero__title">Finger Lickin’ Good</h1>
        <p className="kfc-hero__subtitle">
          Hot, crispy, and delivered fast. Grab your bucket now.
        </p>
        <a className="kfc-hero__cta" href="">Order now</a>
      </div>
    </div>
  );
}
