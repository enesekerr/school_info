"use client";

import Image from "next/image"; // next/image'ı import edin

export default function TurkeyMap({ isCenter = false }: { isCenter?: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg ${
        isCenter ? "max-h-96" : "h-64" // 'h-64' veya 'h-full' ihtiyacınıza göre ayarlayın
      } aspect-video`} // Fotoğrafın genişliğe göre 16:9 en-boy oranına sahip olmasını sağlar
    >
      <Image
        src="/eminegonenort.jpg" // Okul fotoğrafınızın yolu
        alt="Emine Gönen Ortaokulu"
        fill // Bu, görselin üst 'div'i doldurmasını sağlar
        className="object-cover" // Fotoğrafın orantısını bozmadan alanı kaplamasını sağlar
      />
    </div>
  );
}