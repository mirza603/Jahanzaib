export default function ServicesSection() {
  return (
    <section id="services" className="service__section overhid pt-120 pb-120">
      <div className="container">
        <div className="project__head text-center">
          <span className="common__sub" data-aos="fade-down" data-aos-duration="1000">
            Services That i Provide
          </span>
          <h2 className="fw-500" data-aos="fade-up" data-aos-duration="1200">
            My special service for your business development
          </h2>
        </div>
        <div className="service__uniquewrap">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="service__unique__item pb-40 pt-40" data-aos="fade-up" data-aos-duration={`${1000 + (n - 1) * 200}`}>
              <div className="left__service">
                <div className="serial__adjust">
                  <span>{`0${n}`}</span>
                  <div className="cont">
                    <h5>{["Designer", "Branding", "UI/UX Design", "Web Design", "SEO Analytics"][n - 1]}</h5>
                    <h2>
                      <a href="#services">
                        {[
                          "Illustration Design",
                          "Business Branding",
                          "Web UI/UX Design",
                          "Application Design",
                          "Digital Marketing",
                        ][n - 1]}
                      </a>
                    </h2>
                  </div>
                </div>
                <p className="pra">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. sunt in culpa qui officia deserunt mollit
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


