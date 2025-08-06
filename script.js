// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('birthdayMusic');
    const playMusicBtn = document.getElementById('playMusicBtn');

    // Create and set up birthday music
    setupBirthdayMusic();

    // Music control functionality
    function setupBirthdayMusic() {
        // Create a more reliable birthday song source
        audio.innerHTML = `
            <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmYgAzWH0fPTgjMGHm7A7+OZURE" type="audio/wav">
            <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" type="audio/wav">
        `;

        // Try to play audio automatically
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Autoplay succeeded
                playMusicBtn.classList.add('hidden');
            }).catch(() => {
                // Autoplay was prevented
                playMusicBtn.classList.remove('hidden');
            });
        }
    }

    // Play music button click handler
    playMusicBtn.addEventListener('click', function() {
        audio.play().then(() => {
            playMusicBtn.classList.add('hidden');
        }).catch(error => {
            console.log('Error playing audio:', error);
        });
    });

    // Add extra sparkle effects on click
    document.addEventListener('click', function(e) {
        createSparkleEffect(e.pageX, e.pageY);
    });

    function createSparkleEffect(x, y) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 20px;
            pointer-events: none;
            z-index: 1000;
            animation: sparkleExplosion 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }

    // Add sparkle explosion keyframe
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleExplosion {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.2) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add floating birthday wishes
    function createFloatingWish() {
        const wishes = ['🎉', '🎂', '🎈', '🎁', '🌟', '💖', '🎵', '🌸'];
        const wish = document.createElement('div');
        wish.innerHTML = wishes[Math.floor(Math.random() * wishes.length)];
        wish.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}vw;
            bottom: -50px;
            font-size: ${Math.random() * 20 + 20}px;
            pointer-events: none;
            z-index: 2;
            animation: floatUpWish ${Math.random() * 3 + 4}s ease-in-out forwards;
        `;
        
        document.body.appendChild(wish);
        
        setTimeout(() => {
            wish.remove();
        }, 7000);
    }

    // Add floating wish animation
    const wishStyle = document.createElement('style');
    wishStyle.textContent = `
        @keyframes floatUpWish {
            0% {
                bottom: -50px;
                opacity: 0;
                transform: translateX(0px) rotate(0deg);
            }
            20% {
                opacity: 1;
            }
            80% {
                opacity: 1;
            }
            100% {
                bottom: 100vh;
                opacity: 0;
                transform: translateX(${Math.random() * 100 - 50}px) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(wishStyle);

    // Create floating wishes periodically
    setInterval(createFloatingWish, 2000);

    // Add hover effect for wish items
    const wishItems = document.querySelectorAll('.wish-item');
    wishItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, #ff69b4, #ff1493)';
            this.style.color = 'white';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.background = 'linear-gradient(135deg, #ffc0cb, #ffb6c1)';
            this.style.color = '#d63384';
        });
    });

    // Birthday card tilt effect on mouse move
    const birthdayCard = document.querySelector('.birthday-card');
    birthdayCard.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `translateY(-10px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    birthdayCard.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    // Add typing effect to birthday message
    const messages = document.querySelectorAll('.birthday-message');
    messages.forEach(message => {
        const text = message.innerHTML;
        message.innerHTML = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                message.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing effect after page loads
        setTimeout(typeWriter, 2000);
    });

    // Add birthday song lyrics that appear and disappear
    function showLyrics() {
        const lyrics = [
            "🎵 Happy birthday to you... 🎵",
            "🎵 Happy birthday to you... 🎵",
            "🎵 Happy birthday dear friend... 🎵",
            "🎵 Happy birthday to you! 🎵"
        ];
        
        let currentLyric = 0;
        
        function displayLyric() {
            if (currentLyric < lyrics.length) {
                const lyricDiv = document.createElement('div');
                lyricDiv.innerHTML = lyrics[currentLyric];
                lyricDiv.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 2rem;
                    color: #ff69b4;
                    font-family: 'Dancing Script', cursive;
                    z-index: 1000;
                    text-align: center;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                    animation: lyricFade 3s ease-in-out forwards;
                    pointer-events: none;
                `;
                
                document.body.appendChild(lyricDiv);
                
                setTimeout(() => {
                    lyricDiv.remove();
                }, 3000);
                
                currentLyric++;
                setTimeout(displayLyric, 3500);
            }
        }
        
        // Start lyrics after 5 seconds
        setTimeout(displayLyric, 5000);
    }

    // Add lyric fade animation
    const lyricStyle = document.createElement('style');
    lyricStyle.textContent = `
        @keyframes lyricFade {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            20% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.1);
            }
            80% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
        }
    `;
    document.head.appendChild(lyricStyle);

    showLyrics();

    // Add cake interaction
    const cake = document.querySelector('.birthday-cake');
    if (cake) {
        cake.addEventListener('click', function() {
            // Blow out candles effect
            const flames = document.querySelectorAll('.flame');
            flames.forEach((flame, index) => {
                setTimeout(() => {
                    flame.style.opacity = '0';
                    flame.style.transform = 'scale(0)';
                }, index * 100);
            });
            
            // Add smoke effect
            setTimeout(() => {
                for (let i = 0; i < 3; i++) {
                    const smoke = document.createElement('div');
                    smoke.innerHTML = '💨';
                    smoke.style.cssText = `
                        position: absolute;
                        top: -60px;
                        left: ${35 + i * 20}px;
                        font-size: 16px;
                        animation: smokeRise 2s ease-out forwards;
                        pointer-events: none;
                    `;
                    cake.appendChild(smoke);
                    
                    setTimeout(() => {
                        smoke.remove();
                    }, 2000);
                }
            }, 300);
            
            // Relight candles after 3 seconds
            setTimeout(() => {
                flames.forEach(flame => {
                    flame.style.opacity = '1';
                    flame.style.transform = 'scale(1)';
                });
            }, 3000);
        });
    }

    // Add smoke animation
    const smokeStyle = document.createElement('style');
    smokeStyle.textContent = `
        @keyframes smokeRise {
            0% {
                opacity: 1;
                transform: translateY(0) scale(0.5);
            }
            100% {
                opacity: 0;
                transform: translateY(-30px) scale(1);
            }
        }
    `;
    document.head.appendChild(smokeStyle);
});

// Alternative birthday music using Web Audio API if external sources fail
function createBirthdayTone() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [
            { freq: 262, duration: 0.5 }, // C
            { freq: 262, duration: 0.5 }, // C
            { freq: 294, duration: 0.5 }, // D
            { freq: 262, duration: 0.5 }, // C
            { freq: 349, duration: 0.5 }, // F
            { freq: 330, duration: 1.0 }, // E
        ];
        
        let currentTime = audioContext.currentTime;
        
        notes.forEach(note => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(note.freq, currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, currentTime);
            gainNode.gain.linearRampToValueAtTime(0.1, currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + note.duration);
            
            oscillator.start(currentTime);
            oscillator.stop(currentTime + note.duration);
            
            currentTime += note.duration;
        });
    } catch (error) {
        console.log('Web Audio API not supported:', error);
    }
}