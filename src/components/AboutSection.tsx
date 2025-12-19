import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="about__section pt-120 pb-120" id="about">
      <div className="container">
        <div className="personal__head text-center">
          <img
            src="/assets/img/about/section-star.png"
            className="mb-30"
            alt="star"
            data-aos="fade-up"
            data-aos-duration="1000"
          />
          <p className="descrp" data-aos="fade-up" data-aos-duration="1500">
            I help businesses build scalable marketing & growth systems that attract qualified leads, automate client acquisition, and grow with better positioning, content, performance marketing, AI and automation.</p>
        </div>

        <div className="singletab">
          <ul className="tablinks">
            <li className="nav-links active">
              <button className="tablink">About Me</button>
            </li>
          </ul>
          <div className="tabcontents">
            <div className="tabitem active">
              <div className="about__v1wrap">
                <div className="row g-4 align-items-lg-start align-items-center">
                  <div className="col-lg-5">
                    <div className="about__onethumb" data-aos="zoom-in" data-aos-duration="500">
                      <img src="/assets/img/about/personal-infothumb.png" alt="img" />
                    </div>
                  </div>
                  <div className="col-lg-7">
                    <div className="about__onecontent">
                      <h2 className="h2-head" data-aos="fade-up" data-aos-duration="500">
                        I create growth systems not only campaigns.
                      </h2>
                      <p className="p-descrip mb-4" data-aos="fade-up" data-aos-duration="500">
                        I'm a performance and growth marketer who builds complete marketing ecosystems not just campaigns.
                      </p>
                       <p className="p-descrip mb-4" data-aos="fade-up" data-aos-duration="500">
                        By combining offer creation, messaging strategy, funnel creation, Paid Marketing, AI, and automation, I help businesses attract the right audience, convert qualified leads into clients, and scale sustainably.
                      </p>
                       <p className="p-descrip" data-aos="fade-up" data-aos-duration="500">
                        My approach connects creativity with systems ensuring every campaign has a clear offer, powerful messaging, and measurable growth
                      </p>
                      <div className="about__contactwrap">
                        <div className="row g-4">
                          <div className="col-xxl-6 col-xl-6 col-lg-12 col-md-6" data-aos="zoom-in">
                            <div className="abox">
                              <div className="about__contbox__item">
                                <span className="ptext fz-18 mb-20 d-block">Email</span>
                                <Link href="mailto:contact@muhammadjahanzaib.com" style={{fontSize:'15px', textTransform:'lowercase'}}>Contact@muhammadjahanzaib.com</Link>
                              </div>
                            </div>
                          </div>
                          <div className="col-xxl-6 col-xl-6 col-lg-12 col-md-6" data-aos="zoom-in">
                            <div className="abox">
                              <div className="about__contbox__item">
                                <span className="ptext fz-18 mb-20 d-block">Location</span>
                                <Link href="#0">Dubai, UAE</Link>
                              </div>
                            </div>
                          </div>
                          <div className="col-xxl-6 col-xl-6 col-lg-12 col-md-6" data-aos="zoom-in">
                            <div className="abox">
                              <div className="about__contbox__item">
                                <span className="ptext fz-18 mb-20 d-block">Experience</span>
                                <Link href="#0">9+ Years in Performance & Growth Marketing</Link>
                              </div>
                            </div>
                          </div>
                          <div className="col-xxl-6 col-xl-6 col-lg-12 col-md-6" data-aos="zoom-in">
                            <div className="abox">
                              <div className="about__contbox__item">
                                <span className="ptext fz-18 mb-20 d-block">Specialisation</span>
                                <Link href="#0">Branding, Lead gen, Growth AI, Automation & Funnels</Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}


