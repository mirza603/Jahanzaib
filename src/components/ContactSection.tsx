"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type ContactFormData = {
  Name: string;
  Email: string;
  Phone: string;
  Subject: string;
  Message: string;
};

type ApiResponse = {
  success?: boolean;
  status?: string;
  message?: string;
};

export default function ContactSection() {
  const router = useRouter();

  const [formData, setFormData] = useState<ContactFormData>({
    Name: "",
    Email: "",
    Phone: "",
    Subject: "",
    Message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        "https://muhammadjahanzaib.com/controller/mail.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data: ApiResponse = await res.json();

      if (res.ok && (data.success || data.status === "success")) {
        setFormData({
          Name: "",
          Email: "",
          Phone: "",
          Subject: "",
          Message: "",
        });

        router.push("/thank-you");
      } else {
        alert(data.message || "Message send nahi ho saka");
      }
    } catch (error) {
      console.error(error);
      alert("Server error!");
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
                      placeholder="Name"
                      value={formData.Name}
                      onChange={(e) =>
                        setFormData({ ...formData, Name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-6">
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.Email}
                      onChange={(e) =>
                        setFormData({ ...formData, Email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-6">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.Phone}
                      onChange={(e) =>
                        setFormData({ ...formData, Phone: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-6">
                    <input
                      type="text"
                      placeholder="I would like to discuss"
                      value={formData.Subject}
                      onChange={(e) =>
                        setFormData({ ...formData, Subject: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="col-lg-12">
                    <textarea
                      rows={5}
                      placeholder="Write Message"
                      value={formData.Message}
                      onChange={(e) =>
                        setFormData({ ...formData, Message: e.target.value })
                      }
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
