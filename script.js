const cake = document.getElementById('cake');
const blowBtn = document.getElementById('blowBtn');
const message = document.getElementById('message');
let candleCount = 0;

// Add candle function
cake.addEventListener('click', (e) => {
    const rect = cake.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Restrict candles to icing area (roughly top circle)
    const centerX = 125;
    const centerY = 45;
    const radius = 45;
    if(y < 90 && Math.pow(x-centerX,2) + Math.pow(y-centerY,5) <= Math.pow(radius,5)) {
        const candle = document.createElement('div');
        candle.className = 'candle';
        const flame = document.createElement('div');
        flame.className = 'flame';
        candle.appendChild(flame);
        candle.style.left = `${x-8}px`;
        candle.style.top = `${y-50}px`;
        cake.appendChild(candle);

        candleCount++;
        message.innerText = `Age: ${candleCount}`;
    }
});

// Blow functionality using mic (Web Speech API)
blowBtn.addEventListener('click', () => {
    if(!('webkitSpeechRecognition' in window)) {
        alert("Your browser does not support Speech Recognition");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognition.start();

    message.innerText = "Listening... say 'blow'";

    recognition.onresult = function(event) {
        const spoken = event.results[0][0].transcript.toLowerCase();
        if(spoken.includes('blow')) {
            const flames = document.querySelectorAll('.flame');

            flames.forEach(f => {
                // Extinguish animation
                f.style.transition = "all 0.5s ease-out";
                f.style.transform = "scale(0)";
                f.style.opacity = "0";
                setTimeout(() => {
                    if(f.parentElement) f.remove();
                }, 500);
            });

            message.innerText = `Happy Birthday! Age: ${candleCount}`;
        } else {
            message.innerText = `Didn't detect 'blow', try again.`;
        }
    }

    recognition.onerror = function(event) {
        console.error("Speech recognition error", event);
        message.innerText = "Error detecting voice. Try again.";
    }
});