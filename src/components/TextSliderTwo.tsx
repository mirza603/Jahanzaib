export default function TextSliderTwo() {
  const items = [
    "350+ Projects Delivered",
    "100M+ AED Ad Spent",
    "80% Lead Quality Achieved",
    "600M+ AED Revenue Generated",
  ];

  return (
    <div className="marquee-wrapper text-slider">
      <div className="marquee-inner to-right">
        <ul className="marqee-list d-flex">
          <li className="marquee-item">

            {items.map((text, i) => (
              <span key={i} className="d-inline-flex align-items-center gap-2">
                <span className="stroke-text" style={{color:'#000', fontWeight:600}}>{text}</span>

                  <img
                  src="/assets/img/about/section-star.png"
                  alt="star"
                  className="mx-2 star-icon"
                  style={{filter:'invert(1) brightness(0)', width:'25px;'}}
                />
              </span>
            ))}

          </li>
        </ul>
      </div>
    </div>
  );
}
