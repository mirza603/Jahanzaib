export default function SubSidebar() {
  return (
    <div className="subside__barmenu sub__contact">
      <div className="remove__click d-flex justify-content-center align-items-center">
        <i className="bi bi-x-lg"></i>
      </div>
      <div className="sub__contact__wrapper d-grid">
        <a href="/" className="side-logo">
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
        </a>
        <p>
          I help businesses build scalable marketing systems that attract qualified leads, automate client acquisition, and grow with AI and performance marketing. 
        </p>
        <div className="sub__contact-left d-grid">
          <div className="sub__contac-item">
            <div className="content">
              <span className="address d-block">Location</span>
              <span className="textp">Dubai, UAE</span>
            </div>
          </div>
          <div className="sub__contac-item">
            <div className="content">
              <span className="address d-block">email</span>
              <a href="mailto:contact@muhammadjahanzaib.com" className="textp">
                 contact@muhammadjahanzaib.com
              </a>
            </div>
          </div>
          <div className="sub__contac-item">
            <div className="content">
              <span className="address d-block">call now</span>
              <a href="tel:+971569004338" className="textp">
                (+971)-56900-4338
              </a>
            </div>
          </div>
        </div>
        <div className="sub__contact-right mb-80 position-relative">
          <ul className="social d-flex gap-3">
            <li>
              <a href="https://www.facebook.com/MuhammadJahanzaibKhawja">
                <i className="bi bi-facebook"></i>
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/muhammad-jahanzaib-khawja/">
                <i className="bi bi-linkedin"></i>
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/muhammadjahanzaibkhawja">
                <i className="bi bi-instagram"></i>
              </a>
            </li>
          </ul>
        </div>
        <a href="#0" className="d-flex justify-content-center fw-500 cmn--btn align-items-center gap-2">
          <span>
            <i className="bi bi-chevron-right"></i>
          </span>
          <span className="get__text">Let's Talk</span>
        </a>
      </div>
    </div>
  );
}


