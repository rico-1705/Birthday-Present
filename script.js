document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('surpriseBtn');
    const modal = document.getElementById('birthdayModal');
    const closeBtn = document.querySelector('.close-btn');

    button.addEventListener('click', () => {
        // Show the custom modal
        modal.style.display = "block";
        
        // Update the main button text
        button.textContent = "Sent with Love";
        button.style.background = "#d63384";
    });

    // Close the modal when clicking (x)
    closeBtn.onclick = () => {
        modal.style.display = "none";
    }

    // Close the modal when clicking anywhere outside of it
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});