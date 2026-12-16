const itemRepository = require("../repositories/itemRepositories");

async function getAllItem() {
    return await itemRepository.getAllItems();
}

async function getItemById(itemId) {
    const item = await itemRepository.getItemById(itemId);

    if (!item) {
        const error = new Error("Item not found");
        error.statusCode = 404;
        throw error;
    }

    return item;
}

module.exports = {
    getAllItem,
    getItemById,
}