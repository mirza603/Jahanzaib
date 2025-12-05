export default function FooterSection() {
  return (
    <footer className="footer__section" id="contact">
      <div className="container">
        <div className="footer__top pt-120 pb-120">
          <div className="fl" data-aos="fade-up" data-aos-duration="1000">
            Get In Touch
          </div>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="get__content">
                <h2 className="mb-4">Ready to Build Your Growth System?</h2>
                <p>
                  Let's talk about how Marketing, AI, branding, and automation can scale your business.
                </p>
                <a href="#0">Contact@muhammadjahanzaib.com</a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="get__rightcontetn">
                <div className="row g-4">
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <a href="https://www.facebook.com/MuhammadJahanzaibKhawja" className="social__footer">
                      Facebook<i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6">
                    <a href="https://www.linkedin.com/in/muhammad-jahanzaib-khawja/" className="social__footer">
                      Linkedin<i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6 m-auto mt-4">
                    <a href="https://www.instagram.com/muhammadjahanzaibkhawja" className="social__footer">
                      Instagram<i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                  {/* <div className="col-lg-6 col-md-6 col-sm-6">
                    <a href="#0" className="social__footer">
                      Webflow<i className="bi bi-arrow-right"></i>
                    </a>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer__bottom cmn__bg">
        <div className="container">
          <div className="copyright">
            <p className="white">
              {" "}
              Copyright © 2025 <a href="#" className="base">Muhammad Jahanzaib Khawja</a> All rights reserved.
            </p>
            <ul className="terms">
              <li>
                <a href="#0">Terms & Condition</a>
              </li>
              <li>
                <a href="#0">Privacy Policy</a>
              </li>
            </ul>
            <a href="#about" className="toparrow">
              <i className="bi bi-arrow-up-short"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


