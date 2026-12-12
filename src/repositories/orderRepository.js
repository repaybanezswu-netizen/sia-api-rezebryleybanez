//Reze Bryle Ybanez
//import supabase from config/
const supabase = require("../config/supabaseClient");

//Extract All Orders
async function getAllOrders() {
    const {data,error} = await supabase
    .from("orders")
    .select("*")
    .order("created_at", {ascending: true});

    //Error Handling (if value from valideCreateOrder is true, throws error)
    if (error) {
        throw error;
    }

    return data;
}

//Method Exporting
module.exports = getAllOrders;

