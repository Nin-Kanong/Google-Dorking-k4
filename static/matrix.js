// Matrix Background Animation
class MatrixBackground {
    constructor(canvasId = 'matrix') {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~";
        this.charArray = this.chars.split("");
        this.rainDrops = [];
        this.fontSize = 14;
        this.columns = 0;
        this.animationId = null;
        this.lastTime = 0;
        this.fps = 30;
        this.interval = 1000 / this.fps;
        this.dropSpeed = 1;
        
        this.init();
        this.setupEvents();
    }

    init() {
        this.resize();
        this.createRainDrops();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.createRainDrops();
    }

    createRainDrops() {
        this.rainDrops = [];
        for (let x = 0; x < this.columns; x++) {
            this.rainDrops[x] = {
                y: Math.random() * this.canvas.height,
                speed: 0.5 + Math.random() * 2,
                char: this.charArray[Math.floor(Math.random() * this.charArray.length)],
                opacity: 0.1 + Math.random() * 0.9
            };
        }
    }

    draw() {
        // Create fading effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Set font and color
        this.ctx.font = `${this.fontSize}px monospace`;
        
        // Draw each column
        for (let i = 0; i < this.rainDrops.length; i++) {
            const drop = this.rainDrops[i];
            
            // Randomly change character occasionally
            if (Math.random() > 0.99) {
                drop.char = this.charArray[Math.floor(Math.random() * this.charArray.length)];
            }
            
            // Set color with opacity
            const opacity = Math.min(drop.opacity, 1);
            this.ctx.fillStyle = `rgba(0, 255, 0, ${opacity})`;
            
            // Draw character
            this.ctx.fillText(drop.char, i * this.fontSize, drop.y);
            
            // Move drop down
            drop.y += drop.speed * this.dropSpeed;
            
            // Fade out as drop falls
            drop.opacity *= 0.99;
            
            // Reset drop when it goes off screen or becomes too faint
            if (drop.y * this.fontSize > this.canvas.height || drop.opacity < 0.1) {
                this.resetDrop(i);
            }
        }
    }

    resetDrop(index) {
        this.rainDrops[index] = {
            y: 0,
            speed: 0.5 + Math.random() * 2,
            char: this.charArray[Math.floor(Math.random() * this.charArray.length)],
            opacity: 0.1 + Math.random() * 0.9
        };
    }

    animate(currentTime = 0) {
        if (!this.lastTime) this.lastTime = currentTime;
        
        const delta = currentTime - this.lastTime;
        
        if (delta > this.interval) {
            this.draw();
            this.lastTime = currentTime - (delta % this.interval);
        }
        
        this.animationId = requestAnimationFrame((time) => this.animate(time));
    }

    setupEvents() {
        window.addEventListener('resize', () => {
            this.resize();
        });

        // Mouse interaction
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const column = Math.floor(x / this.fontSize);
            if (column >= 0 && column < this.rainDrops.length) {
                // Speed up drops near mouse
                this.rainDrops[column].speed = 5;
                this.rainDrops[column].opacity = 1;
                
                // Reset after delay
                setTimeout(() => {
                    this.rainDrops[column].speed = 0.5 + Math.random() * 2;
                }, 1000);
            }
        });

        // Touch interaction
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = this.canvas.getBoundingClientRect();
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            
            const column = Math.floor(x / this.fontSize);
            if (column >= 0 && column < this.rainDrops.length) {
                this.rainDrops[column].speed = 5;
                this.rainDrops[column].opacity = 1;
                
                setTimeout(() => {
                    this.rainDrops[column].speed = 0.5 + Math.random() * 2;
                }, 1000);
            }
        }, { passive: false });
    }

    updateSpeed(speed) {
        this.dropSpeed = Math.max(0.1, Math.min(speed, 5));
    }

    updateOpacity(opacity) {
        this.ctx.globalAlpha = Math.max(0.1, Math.min(opacity, 1));
    }

    updateChars(chars) {
        this.charArray = chars.split("");
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        window.removeEventListener('resize', () => this.resize());
        this.canvas.removeEventListener('mousemove', () => {});
        this.canvas.removeEventListener('touchmove', () => {});
    }
}

// Initialize matrix when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.matrix = new MatrixBackground();
});