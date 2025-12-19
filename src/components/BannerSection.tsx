import Link from "next/link";

export default function BannerSection() {
  return (
    <section className="banner__section">
      <header className="header-section">
        <div className="container">
          <div className="header-wrapper">
            <div className="main__logo">
              <Link href="/" className="logo">
                <div className="box text-center">
                <span
                  className="fz-30 mati fw-600 text-uppercase"
                  style={{
                    WebkitTextStrokeWidth: "1px",
                    WebkitTextStrokeColor: "var(--base)",
                    color: "transparent",
                    letterSpacing: "8px",
                  }}
                >
                  M.Jahanzaib
                </span>
              </div>
              </Link>
            </div>
            <ul className="main-menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="#about">About</Link>
              </li>
              {/* <li>
                <Link href="#prot">Work</Link>
              </li> */}
                <li>
                <Link href="#services">Services</Link>
              </li>
              <li>
                <Link href="#testi">Testimonial</Link>
              </li>
               <li>
                <Link href="#blog">Blog</Link>
              </li>
              <li>
                <Link href="#contact">Contact</Link>
              </li>
            </ul>
            <div className="menu__components d-flex align-items-center">
              <Link href="#contact" className="d-flex fw-500 cmn--btn align-items-center gap-2">
                <span className="get__text">Let's Talk</span>
                <span>
                  <i className="bi bi-arrow-right fz-20"></i>
                </span>
              </Link>
              <div className="header-bar d-lg-none">
                <span></span>
                <span></span>
                <span></span>
              </div>
              {/* <div className="remove__click">
                <i className="bi bi-list"></i>
              </div> */}
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-8">
            <div className="banner__content">
              <Link href="#0" className="bn__currently">
                <span className="d-block">Currently available for freelance</span>
                <span className="d-flex gap-4 align-items-center">
                  worldwide<i className="bi bi-arrow-up-right"></i>
                </span>
              </Link>
              <h1>
                <span className="hone"> AI-Driven Performance &</span>
                <span className="d-block designers" data-text="Growth Marketer">Growth Marketer</span>
              </h1>
              <div className="video__area">
                <Link href="#contact" className="d-flex fw-500 cmn--btn align-items-center gap-2">
                <span className="get__text">Book Strategy Call</span>
                <span>
                  <i className="bi bi-arrow-right fz-20"></i>
                </span>
              </Link>
              <Link href="#contact" className="fw-500 cmn--btn align-items-center gap-2 d-none d-sm-flex d-md-flex d-lg-flex d-xl-flex">
                <span className="get__text">Explore My Work</span>
                <span>
                  <i className="bi bi-arrow-right fz-20"></i>
                </span>
              </Link>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-12 col-md-4">
            <div className="banner__thumb" >
              <img src="/assets/img/man.png" alt="man-img" />
            </div>
          </div>
        </div>
      </div>

      <div className="banner__leftinfo">
        <div className="left__infomobile">
          <Link href="tel:+971569004338">
            <img src="/assets/img/banner/dial.png" alt="img" />
          </Link>
          <Link href="tel:+971569004338"> (+971)-56900-4338 </Link>
        </div>
        <div className="right__infoscroll">
          <Link href="#about" className="scroll">
            scroll down
          </Link>
          <Link href="#about" className="scroll__bar">
            <img src="/assets/img/banner/scroll-down.png" alt="img" />
          </Link>
        </div>
      </div>

      <div className="banner__rightinfo">
        <div className="right__infoscroll">
          <Link href="#0" className="scroll">
            Follow Me
          </Link>
          <Link href="#0" className="scroll__bar">
            <img src="/assets/img/banner/scroll-down.png" alt="img" />
          </Link>
        </div>
        <div className="banner__xlsocial">
          <ul className="banner__soci d-grid justify-content-center">
            <li>
              <Link href="https://www.facebook.com/MuhammadJahanzaibKhawja">
                <i className="bi bi-facebook"></i>
              </Link>
            </li>
            <li>
              <Link href="https://www.instagram.com/muhammadjahanzaibkhawja">
                <i className="bi bi-instagram"></i>
              </Link>
            </li>
            <li>
              <Link href="https://www.linkedin.com/in/muhammad-jahanzaib-khawja/">
                <i className="bi bi-linkedin"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}


