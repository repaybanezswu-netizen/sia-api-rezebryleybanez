//Reze Bryle P. Ybanez
//Validation
function validateCreateOrder(payload) {
    const errors = []

    //Customer Id Validation
    if (!payload.customerId) {
        errors.push('customerId is required');
    }

    //Length Validation
    if (!Array.isArray(payload.items) || payload.items.length === 0) {
        errors.push('At least one item is required');
    }

    //Items Validation
    if (Array.isArray(payload.items)) {
        payload.items.forEach((item, index) => {
            //ItemId Validation
            if (!item.itemId) {
                errors.push(`Item ${index + 1}: itemId is required`);
            }

            //Quantity Validation
            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                errors.push(`Item ${index + 1}: quantity must be a positive integer.`);
            } 
        });
    }

    //Displays Value
    return {
        isValid: error.length === 0,
        errors, 
    };
}

module.exports = validateCreateOrder;