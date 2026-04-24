// RC2 Roleplay - Scripts

document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active Link Highlighting
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Mock Player Count Update (Simulating FiveM Server Fetch)
    const updatePlayerCount = () => {
        const countElement = document.getElementById('player-count');
        if(!countElement) return;
        
        // In a real scenario, you'd fetch from FiveM API:
        // fetch('http://your-server-ip:30120/players.json')
        
        // Random fluctuation for realism
        const currentCount = parseInt(countElement.innerText);
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        
        let newCount = currentCount + change;
        if(newCount < 0) newCount = 0;
        if(newCount > 256) newCount = 256; // Max slots
        
        countElement.innerText = newCount;
    };

    setInterval(updatePlayerCount, 10000); // Update every 10 seconds
});

// Copy IP Function
function copyIP() {
    const serverIP = "connect 127.0.0.1:30120"; // Replace with real IP
    
    navigator.clipboard.writeText(serverIP).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const tempInput = document.createElement("input");
        tempInput.value = serverIP;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast();
    });
}

// Show Toast Notification
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    
    // Play a subtle sound (optional)
    // const audio = new Audio('click.mp3');
    // audio.play().catch(e => {});
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
