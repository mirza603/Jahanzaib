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
          body: JSON.stringify(formData), // 👈 capital keys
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
        alert(data.message ?? "Message send nahi ho saka");
      }
    } catch (err) {
      console.error(err);
      alert("Server error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-4">

      <input
        type="text"
        placeholder="Name"
        value={formData.Name}
        onChange={(e) =>
          setFormData({ ...formData, Name: e.target.value })
        }
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={formData.Email}
        onChange={(e) =>
          setFormData({ ...formData, Email: e.target.value })
        }
        required
      />

      <input
        type="tel"
        placeholder="Phone"
        value={formData.Phone}
        onChange={(e) =>
          setFormData({ ...formData, Phone: e.target.value })
        }
        required
      />

      <input
        type="text"
        placeholder="Subject"
        value={formData.Subject}
        onChange={(e) =>
          setFormData({ ...formData, Subject: e.target.value })
        }
        required
      />

      <textarea
        placeholder="Message"
        value={formData.Message}
        onChange={(e) =>
          setFormData({ ...formData, Message: e.target.value })
        }
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>

    </form>
  );
}
