export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Shawn Beltran",
      role: "CEO, Dubai Realty Hub",
      testimonial: "Before working with Jahanzaib, our campaigns were inconsistent. His automation system alone doubled our appointment rate in 6 weeks.",
      rating: 5,
    },
    {
      name: "John Methcel",
      role: "Marketing Head, Property Avenue",
      testimonial: "His approach to personal branding completely changed how clients perceive our team.",
      rating: 4,
    },
    {
      name: "Nethon Jr",
      role: "Freelance Designer",
      testimonial: "I am absolutely thrilled with the results! They really understood my vision and helped bring it to life. A fantastic experience from start to finish.",
      rating: 5,
    },
  ];

  return (
    <section className="testimonial__section pt-120 pb-120" id="testi">
      <div className="container">
        <div className="project__head text-center">
          <span className="common__sub" data-aos="fade-up" data-aos-duration="1000">
            Testimonial
          </span>
          <h2 className="fw-500" data-aos="fade-down" data-aos-duration="1000">
            Trusted by Growing Businesses & <span className="d-block">Professionals</span>
          </h2>
        </div>
        <div className="testimonial__v1wrap pb-120" data-aos="fade-up" data-aos-duration="1000">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="swiper testimonial__slidewrap">
                <div className="swiper-wrapper">
                  {testimonials.map(({ name, role, testimonial, rating }) => (
                    <div key={name} className="test__slide swiper-slide">
                      <div className="d-flex mb-40 align-items-center gap-2">
                        {Array.from({ length: rating }).map((_, i) => (
                          <i key={i} className="bi bi-star-fill ratting fz-20"></i>
                        ))}
                      </div>
                      <p>{testimonial}</p>
                      <h4 className="base mb-2">{name}</h4>
                      <span className="fz-18 ptext">{role}</span>
                    </div>
                  ))}
                </div>
                <div className="swiper-pagination3"></div>
              </div>
            </div>
          </div>
          <div className="quote">
            <img src="/assets/img/testimonial/quote.png" alt="quote icon" />
          </div>
          <div className="man1">
            <img src="/assets/img/testimonial/man1.png" alt="customer 1" />
          </div>
          <div className="man2">
            <img src="/assets/img/testimonial/man3.png" alt="customer 2" />
          </div>
          <div className="man3">
            <img src="/assets/img/testimonial/man2.png" alt="customer 3" />
          </div>
          <div className="test__shape">
            <img src="/assets/img/testimonial/testi-arrow.png" alt="testimonial arrow" />
          </div>
        </div>

        {/* <div className="sponsor__area pt-120">
          <h4 className="sponsor__title" data-aos="fade-down" data-aos-duration="1000">
            More than 100+ companies trusted us worldwide
          </h4>
          <div className="swiper sponsor__wrap">
            <div className="swiper-wrapper">
              {[1, 2, 3, 4, 6, 2].map((n, idx) => (
                <div key={idx} className="sponsor__slide swiper-slide">
                  <img src={`/assets/img/testimonial/partner${n}.png`} alt="company logo" />
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
