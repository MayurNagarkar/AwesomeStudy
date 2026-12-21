import VehicleCard from "@/app/_components/VehicleCard";

export const metadata = {
  title: "Vehicles",
};

// Replace with `const vehicles = await getVehicles();` once Supabase is connected
const vehicles = [
  {
    id: 1,
    name: "001 — Silver Classic",
    maxCapacity: 4,
    regularPrice: 120,
    discount: 0,
    image: "/vehicle-001.png",
  },
  {
    id: 2,
    name: "002 — Sunburst Yellow",
    maxCapacity: 4,
    regularPrice: 135,
    discount: 15,
    image: "/vehicle-002.png",
  },
  {
    id: 3,
    name: "003 — Sunset Orange",
    maxCapacity: 4,
    regularPrice: 140,
    discount: 0,
    image: "/vehicle-003.png",
  },
  {
    id: 4,
    name: "004 — Coastal Blue",
    maxCapacity: 4,
    regularPrice: 150,
    discount: 20,
    image: "/vehicle-004.png",
  },
  {
    id: 5,
    name: "005 — Cream Vintage",
    maxCapacity: 4,
    regularPrice: 130,
    discount: 0,
    image: "/vehicle-005.png",
  },
  {
    id: 6,
    name: "006 — Ruby Red",
    maxCapacity: 4,
    regularPrice: 160,
    discount: 25,
    image: "/vehicle-006.png",
  },
  {
    id: 7,
    name: "007 — Forest Green",
    maxCapacity: 4,
    regularPrice: 145,
    discount: 0,
    image: "/vehicle-007.png",
  },
  {
    id: 8,
    name: "008 — Autumn Copper",
    maxCapacity: 4,
    regularPrice: 155,
    discount: 10,
    image: "/vehicle-008.png",
  },
];

export default function Page() {
  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-600 font-medium">
        Our Classic Vehicles
      </h1>
      <p className="text-primary-800 text-lg mb-10">
        Timeless yet effortlessly reliable classic cars, ready for the open
        coastal highway. Pick up your keys, roll down the windows, and enjoy the
        freedom of exploring at your own pace.
      </p>

      {vehicles.length > 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
          {vehicles.map((vehicle) => (
            <VehicleCard vehicle={vehicle} key={vehicle.id} />
          ))}
        </div>
      )}
    </div>
  );
}
