import Link from "next/link";
import Image from "next/image";
import bg from "@/public/bg.jpg";

export default function Page() {
  return (
    <main className="mt-24">
      <Image
        src={bg}
        fill
        placeholder="blur"
        quality={100}
        className="object-cover object-top"
        alt="Classic cars parked in front of The Car Rental coastal facility"
      />

      <div className="relative z-10 text-center">
        <h1 className="text-8xl text-white mb-10 tracking-tight font-normal drop-shadow-md">
          Welcome to The Car Rental.
        </h1>
        <Link
          href="/vehicles"
          className="bg-accent-500 px-8 py-6 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
        >
          Explore vehicles
        </Link>
      </div>
    </main>
  );
}
