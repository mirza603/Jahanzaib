'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function Thanks() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    wrapperRef.current?.classList.remove('opacity-0', 'translate-y-5');
    wrapperRef.current?.classList.add('opacity-100', 'translate-y-0');
  }, []);

    const router = useRouter();

  const goHomeWithReload = () => {
    window.location.href = '/'; // 🔥 full page reload
  };

  return (
    <section className="bg-[#0e0e2c] text-center" style={{padding:'30px'}}>
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center mt-8 pt-8">
          <div className="w-full max-w-3xl">
            <div
              ref={wrapperRef}
              className="
                text-center p-8 md:p-12
                rounded-xl shadow-2xl
                bg-[#1c1c3a] text-white
                transition-all duration-1000 ease-in-out
                opacity-0 translate-y-5
              "
            >
              <i className="fa fa-envelope-open-o text-6xl mb-6 text-green-500"></i>

              <h1 className="text-4xl font-bold mb-3">Thank You!</h1>

              <p className="text-lg text-gray-300 mb-6">
                Your message has been sent successfully. We&apos;ll get back to you soon.
              </p>

                  <div className="menu__components flex items-center justify-center mt-20">
                <button
                  onClick={goHomeWithReload}
                  className="flex fw-500 cmn--btn items-center justify-center gap-2"
                >
                  <span className="get__text">Back To Home</span>
                  <span>
                    <i className="bi bi-arrow-right fz-20"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
