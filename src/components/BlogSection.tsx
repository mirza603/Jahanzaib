export default function BlogSection() {
  return (
    <section className="blog__section overhid pt-120 pb-120" id="blog">
      <div className="container">
        <div className="row g-4">
          <div className="col-xl-4 col-lg-3">
            <div className="project__head">
              <span className="common__sub" data-aos="fade-down" data-aos-duration="1000">
                My Blogs
              </span>
              <h2 className="fw-500 mt-3" data-aos="fade-down" data-aos-duration="1500">
                Recent Posts
              </h2>
              <div className="blog__hoverbox">
                <a href="#blog" className="hover__circle wow fadeInUp" data-wow-duration="1.6s">
                  <span className="box">
                    <i className="bi bi-arrow-up-right"></i>
                    <span className="textmore">Click More Work</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-8 col-lg-9">
            <div className="blog__rightwrap">
              <div className="service__uniquewrap">
                {[1, 2, 3].map((n, i) => (
                  <div key={n} className="service__unique__item pb-40 pt-40" data-aos="fade-up" data-aos-duration={`${1000 + i * 400}`}>
                    <div className="left__service">
                      <div className="serial__adjust">
                        <div className="cont">
                          <span className="dates">Sept 19, 2023</span>
                          <h3>
                            <a href="#blog">Brand design that helps the company grow</a>
                          </h3>
                        </div>
                      </div>
                      <a href="/assets/img/blog/opa-blog.png" className="opa__thumb imgc">
                        <img src="/assets/img/blog/opa-blog.png" alt="img-opa" />
                      </a>
                    </div>
                    <a href="/assets/img/blog/opa-blog.png" className="common__icon imgc">
                      <i className="bi bi-eye"></i>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


