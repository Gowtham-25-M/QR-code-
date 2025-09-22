let imgBox = document.getElementById("imgBox");
let qrImg = document.getElementById("qrImg");
let qrInput = document.getElementById("qrText");

function generateQRCode() {
    // Trim whitespace from the input value
    const inputValue = qrInput.value.trim();

    // Check if the input value is empty
    if (inputValue.length === 0) {
        // If the input is empty, clear the image and remove the "show-img" class
        qrImg.src = "";
        imgBox.classList.remove("show-img");
        
        // Add a "shake" class for visual feedback
        qrInput.classList.add("shake");
        
        // Remove the "shake" class after a short duration
        setTimeout(() => {
            qrInput.classList.remove("shake");
        }, 1); 

        return;
    }

    // Set the source of the QR code image
    qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(inputValue);

    // Add the "show-img" class to display the image box
    imgBox.classList.add("show-img");
}