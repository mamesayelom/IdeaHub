import { supabase } from "../supabase/clients";


export async function getIdees(){

  const { data, error } = await supabase
    .from("ideas")
    .select("*");


  if(error){
    throw error;
  }


  return data;
}

export async function addIdee(idee){

  const {data,error} = await supabase
    .from("ideas")
    .insert([idee])
    .select();

  if(error){
    //console.log("Error adding idea:", error);
    throw error;
    
  }

  //console.log("IDEA ADDED:", data[0]); 
  return data[0];
  
}

export async function updateIdee(id, updatedIdea) {
  const { data, error } = await supabase
    .from("ideas")
    .update(updatedIdea)
    .eq("id", id)
    .select();

  if (error) {
    throw error;
  }

  return data[0];
}

export async function deleteIdee(id) {
  const { data, error } = await supabase
    .from("ideas")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    throw error;
  }

  return data[0];
}