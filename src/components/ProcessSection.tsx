export default function ProcessSection() {
  return (
    <section className="process__section pt-120 pb-120">
      <div className="container">
        <div className="project__head text-center">
          <span className="common__sub" data-aos="fade-down" data-aos-duration="1000">
            Working Process
          </span>
          <h2 className="fw-500" data-aos="fade-up" data-aos-duration="1000">
            Your dream website in just <span className="d-block">few steps</span>
          </h2>
        </div>
        <div className="row g-4">
          {[
            {
              title: "Concept",
              items: [
                "Reviewing any existing branding",
                "Target audience and competitors research",
                "Developing a strategy",
              ],
            },
            {
              title: "Design",
              items: [
                "Developing wireframes and mockup",
                "Choosing typography, color palettes,",
                "Refining the design",
              ],
            },
            {
              title: "Webflow",
              items: [
                "Testing the website thoroughly launch",
                "Choosing typography, color palettes,",
                "Refining the design",
              ],
            },
          ].map((block, idx) => (
            <div key={block.title} className="col-lg-4 col-md-6 col-sm-6" data-aos="flip-up" data-aos-duration="500">
              <div className="process__item">
                <h2 className="white mb-24">{block.title}</h2>
                <p className="mb-30 pra fz-18">Nemo enim ipsam voluptatem voluptas sit aspernatur aut odit aut fugit,</p>
                <ul>
                  {block.items.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


