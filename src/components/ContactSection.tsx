"use client";
import { FormEvent, useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone:"",
    subject:"",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <section className="contact__section">
      <div className="container">
        <div className="row g-4">
          <div
            className="col-lg-12"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="contact__box">
              <div className="replay__box cmn__bg">
                {/* <h3>Leave a Reply</h3> */}

                <form onSubmit={handleSubmit} className="row g-4">
                  <div className="col-lg-6">
                    <input
                      type="text"
                      name="name"
                      placeholder="Leonard Hofstadter"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-6">
                    <input
                      type="email"
                      name="email"
                      placeholder="support@gmail.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-lg-6">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="(+971) 5690 04338"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>
                   <div className="col-lg-6">
                    <input
                      type="text"
                      name="subject"
                      placeholder="I would like to discuss"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-12">
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Write Message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-12">
                    <button
                      type="submit"
                      className="border-0 d-flex fw-500 cmn--btn align-items-center gap-2"
                    >
                      <span className="get__text">Send Message</span>
                      <span>
                        <i className="bi bi-arrow-right fz-20"></i>
                      </span>
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
