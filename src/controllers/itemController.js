//importing itemService from services/
const itemService = require("../services/itemService");

//Request Response Handling for getAllItems
async function getAllItems(req, res) {
    try {
        //stores getAllItem data in items
        const items = await itemService.getAllItem(); 
        
        //Successful Response
        return res.status(200).json({
            success: true,
            message: "Items retrieved successfully.",
            data: items,
        });

    } catch (error) {
        //Error Response
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

//Request Reponse Handling for getItemById
async function getItemById(req, res) {
    try {
        const { id } = req.params; 

        //stores getItemById value in item
        const item =await itemService.getItemById(id);

        //Successful Response
        return res.status(200).json({
            success: true,
            message: "Item retrieved successfully.",
            data: item,
        
        });

    } catch (error) {
        //Error Response
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
}

module.exports = {
    getAllItems,
    getItemById,
}
