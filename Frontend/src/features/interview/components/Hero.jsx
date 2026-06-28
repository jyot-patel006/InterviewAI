import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import '../style/hero.scss';

const Hero = ({ onGetStarted }) => {
    const canvasRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Settings
        const particleCount = 60;
        const particleSize = 1.5;
        const connectionDistance = 150;
        const moveSpeed = 0.5;

        let particles = [];
        let w, h;

        const resize = () => {
            w = canvas.width = canvas.parentElement.offsetWidth;
            h = canvas.height = canvas.parentElement.offsetHeight;
        };

        class Particle {
            constructor() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.vx = (Math.random() - 0.5) * moveSpeed;
                this.vy = (Math.random() - 0.5) * moveSpeed;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, particleSize, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 45, 120, 0.4)';
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > w) this.vx *= -1;
                if (this.y < 0 || this.y > h) this.vy *= -1;
            }
        }

        const init = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, w, h);

            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];
                p1.update();
                p1.draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(255, 45, 120, ${1 - dist / connectionDistance * 0.8})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        init();
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const handlePractice = () => {
        navigate('/voice-assistant');
    };

    return (
        <section className="hero-section">
            <div className="hero-section__background">
                <canvas ref={canvasRef} />
            </div>
            <div className="floating-orb floating-orb--1" />
            <div className="floating-orb floating-orb--2" />

            <div className="hero-section__content">
                <h1>
                    Ace Your Next <br />
                    <span className="gradient-text">Interview with AI</span>
                </h1>
                <p>
                    Unlock personalized strategy reports, analyze job requirements,
                    and perfect your responses with our high-tech, practice-based AI interaction.
                </p>
                <div className="hero-section__cta">
                    <button className="btn btn--primary" onClick={onGetStarted}>
                        Get Started
                    </button>
                    <button className="btn btn--vapi" onClick={handlePractice}>
                        <div className="btn-icon">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                            </svg>
                        </div>
                        Practice with AI
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
