import Image from "next/image";
import image1 from "@/public/about-1.jpg";
import image2 from "@/public/about-2.jpg";

export const metadata = {
  title: "About",
};

export default function Page() {
  return (
    <div className="grid grid-cols-5 gap-x-24 gap-y-32 text-lg items-center">
      <div className="col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Welcome to The Car Rental
        </h1>

        <div className="space-y-8">
          <p>
            Where timeless style and effortless travel meet the open road.
            Nestled along the scenic coastline, we are your gateway to
            unforgettable journeys. But it&apos;s not just about renting a car.
            It&apos;s about the joy of slowing down, taking the scenic route,
            and making memories wherever the road takes you.
          </p>
          <p>
            Our fleet of 8 lovingly maintained classic cars gives you a reliable
            and charming ride, while the real magic lies in the roads ahead.
            Cruise past ocean cliffs, wind through sunlit forest trails, and
            stop wherever the view catches your eye.
          </p>
          <p>
            This is where great road trips begin, surrounded by coastal beauty
            and fresh air. It&apos;s a chance to unplug, enjoy the drive, and
            experience the freedom of exploring at your own pace.
          </p>
        </div>
      </div>

      <div className="col-span-2">
        <Image
          src={image1}
          alt="Classic yellow car parked at a scenic coastal overlook"
          placeholder="blur"
          quality={80}
        />
      </div>

      <div className="relative aspect-square col-span-2">
        <Image
          src={image2}
          fill
          placeholder="blur"
          className="object-cover"
          alt="The Car Rental stone garage with classic cars parked outside"
        />
      </div>

      <div className="col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Crafted for the open road
        </h1>

        <div className="space-y-8">
          <p>
            The Car Rental has been dedicated to preserving the joy of classic
            motoring. Starting with just a handful of vintage automobiles, our
            garage has grown into a trusted destination built on craftsmanship,
            reliability, and genuine hospitality.
          </p>
          <p>
            Over the years, we&apos;ve kept the spirit of The Car Rental alive,
            blending timeless automotive charm with seamless, modern service.
            Every vehicle is inspected with care so you can focus on the journey
            ahead. Pick up your keys and turn every mile into a story worth
            sharing.
          </p>

          <div>
            <a
              href="/vehicles"
              className="inline-block mt-4 bg-accent-500 px-8 py-5 text-primary-800 text-lg font-semibold hover:bg-accent-600 transition-all"
            >
              Explore our classic vehicles
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
