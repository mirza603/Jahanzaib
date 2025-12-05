export default function TextSliderOne() {
    const items = [
    "AI Powered Marketing",
    "Lead Generation",
    "Funnel systems",
    "Marketing Automations",
    "Paid Advertising",
    "Business Growth",
  ];

  return (
 <div className="marquee-wrapper text-slider">
      <div className="marquee-inner to-left">
        <ul className="marqee-list d-flex">
          <li className="marquee-item">
            {/* AI Powered Marketing{" "} */}

            {items.map((text, i) => (
              <span key={i} className="d-inline-flex align-items-center gap-2">
                <span className="stroke-text" style={{color:'#000',fontWeight:600}}>{text}</span>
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
