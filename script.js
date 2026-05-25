document.addEventListener('DOMContentLoaded', () => {
    // Interactive Background
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        requestAnimationFrame(() => {
            document.documentElement.style.setProperty('--mouse-x', x);
            document.documentElement.style.setProperty('--mouse-y', y);
        });
    });

    // Touch support for mobile
    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            const x = e.touches[0].clientX / window.innerWidth;
            const y = e.touches[0].clientY / window.innerHeight;

            requestAnimationFrame(() => {
                document.documentElement.style.setProperty('--mouse-x', x);
                document.documentElement.style.setProperty('--mouse-y', y);
            });
        }
    });

    const urlInput = document.getElementById('urlInput');
    const generateBtn = document.getElementById('generateBtn');
    const inputSection = document.getElementById('inputSection');
    const qrSection = document.getElementById('qrSection');
    const qrContainer = document.getElementById('qrCode');
    const logoBtn = document.getElementById('logoBtn');

    let qrCodeObj = null;

    function generateQR() {
        const url = urlInput.value.trim();

        if (!url) {
            alert('URL을 입력해주세요.');
            return;
        }

        // Start Animation
        inputSection.classList.add('moved-down');

        // Wait for input to move slightly before showing QR
        setTimeout(() => {
            // Clear previous QR
            qrContainer.innerHTML = '';

            // Generate new QR
            qrCodeObj = new QRCode(qrContainer, {
                text: url,
                width: 256,
                height: 256,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });

            qrSection.classList.add('visible');
        }, 300);
    }

    generateBtn.addEventListener('click', generateQR);

    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateQR();
        }
    });

    // Download functionality
    qrContainer.addEventListener('click', () => {
        const img = qrContainer.querySelector('img');
        if (img && img.src) {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const tempImg = new Image();
            
            tempImg.onload = function() {
                canvas.width = tempImg.naturalWidth || 256;
                canvas.height = tempImg.naturalHeight || 256;
                
                // Fill white background for JPEG format (to prevent black background on alpha channels)
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                
                // Draw QR Code image
                ctx.drawImage(tempImg, 0, 0);
                
                const link = document.createElement('a');
                link.href = canvas.toDataURL("image/jpeg", 1.0);
                link.download = 'quick-qr.jpg';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            };
            
            tempImg.src = img.src;
        } else {
            // fallback if img is not loaded yet or library used canvas
            const existingCanvas = qrContainer.querySelector('canvas');
            if (existingCanvas) {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = existingCanvas.width;
                canvas.height = existingCanvas.height;
                
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(existingCanvas, 0, 0);
                
                const link = document.createElement('a');
                link.href = canvas.toDataURL("image/jpeg", 1.0);
                link.download = 'quick-qr.jpg';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        }
    });

    // Reset page by clicking logo
    logoBtn.addEventListener('click', () => {
        // Reset animation states
        inputSection.classList.remove('moved-down');
        qrSection.classList.remove('visible');
        urlInput.value = ''; // Reset input URL
        
        // Clear QR code content after transition has completed (roughly 600ms)
        setTimeout(() => {
            if (!inputSection.classList.contains('moved-down')) {
                qrContainer.innerHTML = '';
            }
        }, 600);
    });
});
