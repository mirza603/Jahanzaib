import Link from "next/link";
import ContactSection from "./ContactSection";

export default function FooterSection() {
  return (
    <footer className="footer__section" id="contact">
      <div className="container">
        <div className="footer__top pt-120 pb-120">
          <div className="fl" data-aos="fade-up" data-aos-duration="1000">
            Get In Touch
          </div>
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="process__item mb-4">
                <span></span>
                <h2 className="mb-4" style={{color:'#C9F31D'}}>Let's Talk For your Next Projects</h2>
                <ul>
                  <li className="fs-6">9+ Years of Experience </li>
                  <li className="fs-6">Digital Marketing Consultant </li>
                  <li className="fs-6">3M+ USD spent on Ads</li>
                  <li className="fs-6">40M+ USD Revenue Generated</li>
                </ul>
                {/* <Link href="mailto:Contact@muhammadjahanzaib.com" className="mt-4 d-block" style={{fontSize:'20px', color:'#FFF'}}>Contact@muhammadjahanzaib.com</Link> */}
              </div>
                 <div className="pro__metting__content">
              <div className="about__contbox__item pb-30" data-aos="fade-up" data-aos-duration="1000">
                <span className="icon">
                  <i className="bi bi-envelope"></i>
                </span>
                <span className="box">
                  <span className="ptext fz-18 mb-1 d-block">Email</span>
                  <Link href="#0">Contact@muhammadjahanzaib.com</Link>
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
            <div className="col-lg-7">
              <ContactSection />
            </div>
          </div>
        </div>
      </div>
      <div className="footer__bottom cmn__bg">
        <div className="container">
          <div className="copyright">
            <p className="white">
              {" "}
              Copyright © 2025 <Link href="#" className="base">Muhammad Jahanzaib Khawja</Link> All rights reserved.
            </p>
            <ul className="terms">
              <li>
                <Link href="https://www.linkedin.com/in/muhammad-jahanzaib-khawja/">Linkedin</Link>
              </li>
              <li>
                <Link href="https://www.facebook.com/MuhammadJahanzaibKhawja">Facebook</Link>
              </li>
              <li>
                <Link href="https://www.instagram.com/muhammadjahanzaibkhawja">Instagram</Link>
              </li>
            </ul>
            <Link href="#about" className="toparrow">
              <i className="bi bi-arrow-up-short"></i>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


