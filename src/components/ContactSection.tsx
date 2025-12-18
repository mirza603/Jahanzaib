"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type ApiResponse = {
  success?: boolean;
  status?: string;
  message?: string;
};

export default function ContactSection() {
  const router = useRouter();

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState<boolean>(false);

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

      if (res.ok && (data.success === true || data.status === "success")) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });

        router.push("/thank-you");
      } else {
        alert(data.message ?? "Message send nahi ho saka");
      }
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Server error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact__section">
      <div className="container">
        <form onSubmit={handleSubmit} className="row g-4">

          <div className="col-lg-6">
            <input
              type="text"
              placeholder="Name"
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
              placeholder="Email"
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
              placeholder="Phone Number"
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
              className="cmn--btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}
