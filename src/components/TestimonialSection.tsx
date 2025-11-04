export default function TestimonialSection() {
  return (
    <section className="testimonial__section pt-120 pb-120" id="testi">
      <div className="container">
        <div className="project__head text-center">
          <span className="common__sub" data-aos="fade-up" data-aos-duration="1000">
            Testimonial
          </span>
          <h2 className="fw-500" data-aos="fade-down" data-aos-duration="1000">
            Happy Words From Happy <span className="d-block">Customer</span>
          </h2>
        </div>
        <div className="testimonial__v1wrap pb-120" data-aos="fade-up" data-aos-duration="1000">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="swiper testimonial__slidewrap">
                <div className="swiper-wrapper">
                  {["Shawn Beltran", "John Methcel", "Nethon Jr"].map((name) => (
                    <div key={name} className="test__slide swiper-slide">
                      <div className="d-flex mb-40 align-items-center gap-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <i key={i} className="bi bi-star-fill ratting fz-20"></i>
                        ))}
                      </div>
                      <p>
                        There are many variations of passages of Lorem Ipsum available, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be hidden in middle of text. All the Lorem Ipsum generators
                      </p>
                      <h4 className="base mb-2">{name}</h4>
                      <span className="fz-18 ptext">Business Owner</span>
                    </div>
                  ))}
                </div>
                <div className="swiper-pagination3"></div>
              </div>
            </div>
          </div>
          <div className="quote">
            <img src="/assets/img/testimonial/quote.png" alt="img" />
          </div>
          <div className="man1">
            <img src="/assets/img/testimonial/man1.png" alt="img" />
          </div>
          <div className="man2">
            <img src="/assets/img/testimonial/man3.png" alt="img" />
          </div>
          <div className="man3">
            <img src="/assets/img/testimonial/man2.png" alt="img" />
          </div>
          <div className="test__shape">
            <img src="/assets/img/testimonial/testi-arrow.png" alt="img" />
          </div>
        </div>

        <div className="sponsor__area pt-120">
          <h4 className="sponsor__title" data-aos="fade-down" data-aos-duration="1000">
            More than 100+ companies trusted us worldwide
          </h4>
          <div className="swiper sponsor__wrap">
            <div className="swiper-wrapper">
              {[1, 2, 3, 4, 6, 2].map((n, idx) => (
                <div key={idx} className="sponsor__slide swiper-slide">
                  <img src={`/assets/img/testimonial/partner${n}.png`} alt="img" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


