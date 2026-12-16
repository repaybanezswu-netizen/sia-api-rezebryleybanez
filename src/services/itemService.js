//Import itemRepositories from repositories/
const itemRepository = require("../repositories/itemRepositories");

//getAllItem  Service Logic
async function getAllItem() {
    return await itemRepository.getAllItems();
}
//getItemById Service Logic
async function getItemById(itemId) {
    const item = await itemRepository.getItemById(itemId);

    //Error Logic
    if (!item) {
        const error = new Error("Item not found");
        error.statusCode = 404;
        throw error;
    }

    return item;
}

//Export
module.exports = {
    getAllItem,
    getItemById,
};