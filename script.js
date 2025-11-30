document.addEventListener('DOMContentLoaded', function() {
    const textElement = document.querySelector('.typing-text');
    const textToType = "Frontend Developer";
    let index = 0;
    let isDeleting = false;

    function type() {
        const currentText = textToType.substring(0, index);
        textElement.textContent = currentText;

        if (!isDeleting && index < textToType.length) {
            // Typing forward
            index++;
            setTimeout(type, 150); // Speed of typing
        } else if (isDeleting && index > 0) {
            // Deleting
            index--;
            setTimeout(type, 100); // Speed of deleting
        } else {
            // Switch between typing and deleting
            isDeleting = !isDeleting;
            // Pause at the end
            setTimeout(type, 1200);
        }
    }

    type();
});
