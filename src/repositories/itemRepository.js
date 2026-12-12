//Reze Bryle Ybanez
const supabase = require("../config/supabaseClient"); //importing config/ module

//Getting All Items
async function getAllItems() {
    const {data, error} = await supabase
        .from("items")
        .select("*")
        .order("created_at", {ascending: false});

    //Error Handling
    if (error) {
        throw error;
    }

    return data;
}

async function getItemById(itemId) {
    const { data, error} = await supabase
    .from("items")
    .select("*")
    .eq("id", itemId)
    .single();

    //Error Handling
    if (error) {
        if (error.code === 'PGRST116') {
            return null;
        } 

        throw error;
    }

    return data
}

module.exports = {
    getAllItems,
    getItemsById,
};