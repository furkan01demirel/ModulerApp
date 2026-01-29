import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [highlight, setHighlight] = useState(false);
  return (
    <div className="sm:mx-auto sm:w-full sm:max-w-sm">
      <Image
        className="mx-auto h-10 w-auto"
        src="/mark.svg"
        alt="Şirketiniz"
        width={500}
        height={500}
      />
      <h2
        className={
          "mt-10 text-center text-2xl font-bold leading-9 tracking-tight transition-all " +
          (highlight
            ? "bg-orange-400 text-black px-3 py-2 rounded-md"
            : "text-gray-900")
        }
      >
        Hesabınıza giriş yapın
      </h2>
      <button
        type="button"
        onClick={() => setHighlight((prev) => !prev)}
        className="flex w-full justify-center rounded-md border border-indigo-600
                px-3 py-1.5 text-sm font-semibold text-indigo-600
                hover:bg-indigo-50 transition"
      >
        Başlığı Vurgula / Kaldır
      </button>
    </div>
  );
}
