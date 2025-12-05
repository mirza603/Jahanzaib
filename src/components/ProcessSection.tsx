export default function ProcessSection() {
  return (
    <section className="process__section pt-120 pb-120">
      <div className="container">
        <div className="project__head text-center">
          <span className="common__sub" data-aos="fade-down" data-aos-duration="1000">
            Working Process
          </span>
          <h2 className="fw-500" data-aos="fade-up" data-aos-duration="1000">
            How I Work
          </h2>
        </div>
        <div className="row g-4">
          {[
            {
              title: "Audit & Strategy",
              desp:"Every great marketing system starts with a clear Strategy and a solid foundation",
              items: [
                "Deep audit of your current marketing and brand positioning",
                "Defining your offer, messaging, and ideal audience",
                "Crafting a strategy focused on attraction, not chasing",
              ],
            },
            {
              title: "System Design & Setup",
              desp:"Once the vision is clear, I build the structure that drives results.",
              items: [
                "Designing the funnel flow and automation architecture",
                "Setting up AI workflows for lead qualification and nurturing",
                "Setting up Marketing Campaigns on Meta, TikTok, and Google",
              ],
            },
            {
              title: "Launch, Optimize & Scale",
              desp:"Scaling isn't about doing more it's about improving what works.",
              items: [
                "Monitoring campaign data and conversion behavior",
                "Testing offers, messaging, and creative variations",
                "Refining systems for higher ROI and consistent lead quality",
              ],
            },
          ].map((block, idx) => (
            <div key={block.title} className="col-lg-4 col-md-6 col-sm-6" data-aos="flip-up" data-aos-duration="500">
              <div className="process__item">
                <h2 className="white mb-24">{block.title}</h2>
                <p className="mb-30 pra fz-18">{block.desp}</p>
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


