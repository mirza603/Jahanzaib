'use client'
import { useEffect } from "react";

interface StatItem {
  number: string;
  label: string;
}

const statsData: StatItem[] = [
  { number: "134+", label: "Businesses Consulted" },
  { number: "80%", label: "Qualified Leads" },
  { number: "90%", label: "Funnel Automation Success" },
  { number: "3M+ USD", label: "Ad Spent" },
];

export default function Stats() {

  useEffect(() => {
    const boxes = document.querySelectorAll<HTMLDivElement>(".stat-box");

    const handleScroll = () => {
      boxes.forEach((box) => {
        const rect = box.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
          box.classList.add("show");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="container my-5">
      <div className="row text-center">

        {statsData.map((item, index) => (
          <div key={index} className="col-md-3 col-sm-6 col-12 mb-4">
            <div className="stat-box p-4 rounded" data-aos="fade-down" data-aos-duration="1000">
              <h2 className="fw-bold" style={{color:'#C9F31D'}}>{item.number}</h2>
              <p className="mb-0">{item.label}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
