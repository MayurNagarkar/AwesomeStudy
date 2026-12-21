import { supabase, supabaseUrl } from "./supabase";

// all functions are returning promise
// these promises are used by React-query's useQuery hook
export async function getVehicles() {
  const { data, error } =
    await supabase.from("vehicles").select("*");

  if (error) {
    console.error(error);
    throw new Error("Vehicles could not be loaded");
  }

  return data;
}




// Create Vehicle if there is no id
// Edit Vehicle if there is an id
export async function createEditVehicle(newVehicle, id) {
  // Create: newVehicle.image will have a file object like this:
  // File {name: 'vehicle-001.png', webkitRelativePath: '', size: 1024, …}

  // Edit: newVehicle.image will have a string (path) like this:
  // https://ukfxrzqejlnyuiiuqeki.supabase.co/storage/v1/object/public/vehicle-images/vehicle-001.png

  const hasImagePath = newVehicle.image?.startsWith?.(supabaseUrl);

  const imageName =
    `${Math.random()}-${newVehicle.image.name}`.replaceAll("/", "");
  const imagePath =
    hasImagePath ?
      newVehicle.image :
      `${supabaseUrl}/storage/v1/object/public/vehicle-images/${imageName}`;

  // 1. Create/Edit Vehicle
  let query = supabase.from("vehicles");

  // A) CREATE
  if (!id) {
    query = query.insert([{ ...newVehicle, image: imagePath }]);
  }

  // B) EDIT
  if (id) {
    query = query.update({ ...newVehicle, image: imagePath }).eq("id", id);
  }

  const { data, error } =
    await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("Vehicle could not be created");
  }

  // 2. Upload Image
  if (hasImagePath) return data;

  const { error: uploadError } = await supabase.storage
    .from("vehicle-images")
    .upload(imageName, newVehicle.image);

  // 3. Delete vehicle if image upload fails
  if (uploadError) {
    await supabase.from("vehicles").delete().eq("id", data.id);
    throw new Error("Vehicle image could not be uploaded");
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



























