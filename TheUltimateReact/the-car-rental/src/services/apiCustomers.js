import { supabase } from "./supabase";

export async function getCustomers() {
  const { data, error } = await supabase.from("customers").select("*");

  if (error) {
    console.error(error);
    throw new Error("Customers could not be loaded");
  }

  return data;
}

export async function getCustomer(id) {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Customer could not be loaded");
  }

  return data;
}

// Used when creating a booking and the customer doesn't exist yet
export async function createCustomer(newCustomer) {
  const { data, error } = await supabase
    .from("customers")
    .insert([newCustomer])
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Customer could not be created");
  }

  return data;
}

export async function updateCustomer(id, updatedFields) {
  const { data, error } = await supabase
    .from("customers")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Customer could not be updated");
  }

  return data;
}
