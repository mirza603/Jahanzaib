import Link from "next/link";

export default function ProjectMeetingSection() {
  return (
    <section className="project__metting overhid pt-120 pb-120">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <div className="pro__metting__content">
              <div className="project__head">
                <span className="common__sub" data-aos="fade-down" data-aos-duration="1000">
                  Need Clients?
                </span>
                <h2 className="fw-500" data-aos="fade-down" data-aos-duration="1600">
                  Let's Build Your Growth System
                </h2>
                <p>I work with businesses that are ready to attract better clients, automate lead generation, and scale sustainably</p>
              </div>
              <div className="about__contbox__item pb-30" data-aos="fade-up" data-aos-duration="1000">
                <span className="icon">
                  <i className="bi bi-envelope"></i>
                </span>
                <span className="box">
                  <span className="ptext fz-18 mb-1 d-block">Email</span>
                  <Link href="mailto:contact@muhammadjahanzaib.com" style={{textTransform:'lowercase'}}>contact@muhammadjahanzaib.com</Link>
                </span>
              </div>
              <div className="about__contbox__item pb-30 pt-30" data-aos="fade-up" data-aos-duration="1500">
                <span className="icon">
                  <i className="bi bi-phone"></i>
                </span>
                <span className="box">
                  <span className="ptext fz-18 mb-1 d-block">WhatsApp</span>
                  <Link href="#0">(+971) 5690 04338</Link>
                </span>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="pro__mettingthumb" data-aos="zoom-in" data-aos-duration="2000">
              <img src="/assets/img/project/project-need.png" alt="img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


