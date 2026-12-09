//imports
const { createClient } = require('@supabase/supabase-js');
require('dotenv');

//.env extraction
const supabase_url = process.env.SUPABASE_URL;
const supabase_key = process.env.SUPABASE_ANON_KEY;

//Error Handling
if (!supabase_url || !supabase_key) {
    throw new Error('Supabase credentials are missing');
}

//Client Creation & Connection
const supabase = createClient (supabase_url, supabase_key);

module.exports = supabase;
