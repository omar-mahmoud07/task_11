var inventory = ["laptop", "mouse", "keyboard"];

function addProduct() {
    var newItem = prompt("Enter the name of the new product:");
    if (newItem) {
        inventory.push(newItem);
        console.log("Action: Add Product");
        console.log("Status: Success - Added " + newItem);
        console.log("Current Inventory:", inventory);
    }
}

function showProducts() {
    console.log("--- Current Warehouse List ---");
    if (inventory.length === 0) {
        console.log("The warehouse is currently empty.");
    } else {
        for (var i = 0; i < inventory.length; i++) {
            console.log((i + 1) + ". " + inventory[i]);
        }
    }
}

function updateProduct() {
    var oldName = prompt("Enter the name of the product to EDIT:");
    var index = inventory.indexOf(oldName);

    if (index !== -1) {
        var newName = prompt("Enter the NEW name for " + oldName + ":");
        if (newName) {
            inventory[index] = newName;
            console.log("Action: Update Product");
            console.log("Status: Success - Changed " + oldName + " to " + newName);
            console.log("Current Inventory:", inventory);
        }
    } else {
        console.log("Action: Update Product");
        console.log("Status: Failed - Product '" + oldName + "' not found in inventory.");
    }
}

function deleteProduct() {
    var itemToDelete = prompt("Enter the name of the product to DELETE:");
    var index = inventory.indexOf(itemToDelete);

    if (index !== -1) {
        inventory.splice(index, 1);
        console.log("Action: Delete Product");
        console.log("Status: Success - Removed " + itemToDelete);
        console.log("Current Inventory:", inventory);
    } else {
        console.log("Action: Delete Product");
        console.log("Status: Failed - Product '" + itemToDelete + "' not found in inventory.");
    }
}