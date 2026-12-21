import { supabase, supabaseUrl } from "./supabase";

// all functions are returning promise
// these promises are resolved by React-query's useQuery hook
export async function getVehicles() {
  const { data, error } = 
    await supabase.from("vehicles").select("*");

  if (error) {
    console.error(error);
    throw new Error("Vehicles could not be loaded");
  }

  return data;
}

export async function createEditVehicle(newVehicle, id) {
  const hasImagePath = newVehicle.image?.startsWith?.(supabaseUrl);

  const imageName = `${Math.random()}-${newVehicle.image?.name}`.replaceAll(
    "/",
    ""
  );
  const imagePath = hasImagePath
    ? newVehicle.image
    : `${supabaseUrl}/storage/v1/object/public/vehicle-images/${imageName}`;

  // 1. Create/edit vehicle
  let query = supabase.from("vehicles");

  // A) CREATE
  if (!id) query = query.insert([{ ...newVehicle, image: imagePath }]);

  // B) EDIT
  if (id) query = query.update({ ...newVehicle, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("Vehicle could not be created/edited");
  }

  // 2. Upload image (only if it's a new file, not an existing URL)
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("vehicle-images")
    .upload(imageName, newVehicle.image);

  // 3. Roll back vehicle creation if image upload fails
  if (storageError) {
    await supabase.from("vehicles").delete().eq("id", data.id);
    console.error(storageError);
    throw new Error(
      "Vehicle image could not be uploaded, and the vehicle was not created"
    );
  }

  return data;
}

export async function deleteVehicle(id) {
  const { data, error } =
    await supabase.from("vehicles").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Vehicle could not be deleted");
  }

  return data;
}
