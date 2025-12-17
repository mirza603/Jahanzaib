export default function ServicesSection() {
  return (
    <section id="services" className="service__section overhid pt-120 pb-120">
      <div className="container">
        <div className="project__head text-center">
          <span className="common__sub" data-aos="fade-down" data-aos-duration="1000">
            What I Do
          </span>
          <h2 className="fw-500" data-aos="fade-up" data-aos-duration="1200">
            My Expertise in Building Growth Systems
          </h2>
        </div>
        <div className="service__uniquewrap">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="service__unique__item pb-40 pt-40" data-aos="fade-up" data-aos-duration={`${1000 + (n - 1) * 200}`}>
              <div className="left__service">
                <div className="serial__adjust">
                  <span>{`0${n}`}</span>
                  <div className="cont">
                    <h5>{["Marketing &", "Performance Marketing ", "Personal &", "Content &", "Qualified ", "AI, Automation &"][n - 1]}</h5>
                    <h2>
                      <a href="#services">
                        {[
                          "Growth Strategy",
                          "(Meta, TikTok & Google)",
                          "Marketing",
                          "Branding",
                          "Lead Generation",
                          "Funnel Systems",
                        ][n - 1]}
                      </a>
                    </h2>
                  </div>
                </div>
                <p className="pra">
                      {[
                          "I help businesses design complete growth ecosystems from offer creation and messaging to audience positioning and monetization.",
                          "I create and manage performance-driven ad campaigns that combine powerful creative strategy with data-backed optimization.",
                          "I create high value content that align with your positioning, offers, and funnels so content doesn’t just get views, it creates demand and drives revenue. The focus is on authority, clarity, and conversion, not posting for the sake of consistency.",
                          "I help entrepreneurs and professionals build authority-driven brands that attract ideal clients through value-based content and strategic positioning.",
                          "I develop lead generation systems that attract, qualify, and nurture your ideal clients automatically. The result fewer cold leads, more meaningful conversations, and a predictable sales pipeline",
                          "I design end-to-end automated funnels powered by AI connecting your marketing, CRM, and nurturing processes seamlessly.",
                        ][n - 1]}
                </p>
              </div>
              <a href="#services" className="common__icon">
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


