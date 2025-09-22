document.addEventListener('DOMContentLoaded', () => {
    const paletteContainer = document.querySelector('.palette');
    const generateBtn = document.getElementById('generateBtn');

    function getRandomHexColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function generatePalette() {
        paletteContainer.innerHTML = ''; // Limpia la paleta anterior
        for (let i = 0; i < 5; i++) {
            const hexColor = getRandomHexColor();
            const colorBox = document.createElement('div');
            colorBox.className = 'color-box';
            colorBox.style.backgroundColor = hexColor;
            colorBox.textContent = hexColor;
            paletteContainer.appendChild(colorBox);
        }
    }

    generateBtn.addEventListener('click', generatePalette);

    // Generar la paleta inicial al cargar la página
    generatePalette();
});