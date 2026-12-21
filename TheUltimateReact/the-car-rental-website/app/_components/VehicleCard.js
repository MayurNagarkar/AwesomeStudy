import { UsersIcon } from "@heroicons/react/24/solid";

function VehicleCard({ vehicle }) {
  const { id, name, maxCapacity, regularPrice, discount, image } = vehicle;

  return (
    <div className="flex border-primary-800">
      <div className="relative bg-transparent flex items-center justify-center border-r border-primary-800">
        <img
          src={image}
          alt={`Vehicle ${name}`}
          className="object-contain w-full h-full max-h-48"
        />
      </div>

      <div className="flex-grow">
        <div className="pt-5 pb-4 px-7 bg-primary-950 text-primary-100">
          <h3 className="text-accent-500 font-semibold text-2xl mb-3">
            Vehicle {name}
          </h3>

          <div className="flex gap-3 items-center mb-2">
            <UsersIcon className="h-5 w-5 text-primary-400" />
            <p className="text-lg text-primary-200">
              For up to <span className="font-bold">{maxCapacity}</span> passengers
            </p>
          </div>

          <p className="flex gap-3 justify-end items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-3xl font-[350]">
                  ${regularPrice - discount}
                </span>
                <span className="line-through font-semibold text-primary-400">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-3xl font-[350]">${regularPrice}</span>
            )}
            <span className="text-primary-200">/ day</span>
          </p>
        </div>

        <div className="bg-primary-950 border-t border-t-primary-800 text-right">
          <a
            href={`/vehicles/${id}`}
            className="border-l border-primary-800 py-4 px-6 inline-block text-primary-100 hover:bg-accent-600 transition-all hover:text-primary-900"
          >
            Details & reservation &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

export default VehicleCard;
