"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContactSection() {
  const router = useRouter();

  // State for form fields initialized to empty strings
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  // State for handling loading and error messages
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

 // Handle form field changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };


// Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    // Validate required fields
    if (!formData.name || !formData.email) {
      setError('Name and Email are required.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://muhammadjahanzaib.com/controller/oail.php", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData),
      });

      const result = await response.json();

      if (response.ok) {
        router.push('/thankyou');
      } else {
        setError(result.message || 'Failed to send email.');
      }
    } catch (error) {
      setError('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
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

                <form onSubmit={handleSubmit} className="row g-4">

                  <div className="col-lg-6">
                           <input
                            type="text"
                            name="name"  // Ensure it matches state keys
                            placeholder="First Name"
                            value={formData.name}
                            onChange={handleInputChange}
                          />
                  </div>

                  <div className="col-lg-6">
                    <input
                    name="email"
                      type="email"
                      placeholder="Email"
                       value={formData.email}
                            onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-lg-6">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                       value={formData.phone}
                            onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-lg-6">
                    <input
                      type="text"
                      name="subject"
                      placeholder="I would like to discuss"
                       value={formData.subject}
                            onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-lg-12">
                    <textarea
                      rows={5}
                      name="message"
                      placeholder="Write Message"
                      value={formData.message}
                            onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-lg-12">
                    <button
                      type="submit"
                      className="border-0 d-flex fw-500 cmn--btn align-items-center gap-2"
                      disabled={loading}
                    >
                      <span className="get__text">
                        {loading ? "Sending..." : "Send Message"}
                      </span>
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
