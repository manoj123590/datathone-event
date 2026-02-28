/* ===== DATATHON 2026 — Main Script ===== */

// ==============================================
// Particle Background System
// ==============================================
(function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    const PARTICLE_COUNT = 80;
    const CONNECT_DIST = 140;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.radius = Math.random() * 2 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    this.x += dx * 0.01;
                    this.y += dy * 0.01;
                }
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < CONNECT_DIST) {
                    const opacity = 1 - dist / CONNECT_DIST;
                    ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.12})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        requestAnimationFrame(animate);
    }
    animate();
})();


// ==============================================
// Scroll-Triggered Reveal Animations (index page)
// ==============================================
(function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));
})();


// ==============================================
// Navbar Scroll Effect
// ==============================================
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 26, 0.92)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 26, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });
})();


// ==============================================
// Winners Page Logic — 5 Events × 3 Prizes
// ==============================================
(function initWinners() {
    const card = document.getElementById('winnerCard');
    if (!card) return; // not on winners page

    // ---- All winners data: 5 events ----
    // Quiz Competition (Team: 2 members)
    // Paper Presentation (Team: 2 members, 1 First, 2 Second, 1 Third prizes)
    // Treasure Hunt (Team: 2 members)
    // Digital Post Making (Individual: 1 member)
    // Debugging (Individual: 1 member)
    const allEvents = {
        quiz: {
            label: 'Quiz Competition',
            winners: [
                {
                    prize: '1ST PRIZE', badgeClass: 'winner-card__badge--1st', trophy: '🥇', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Outstanding performance — true data champions!"',
                    members: [
                        { name: 'Arun Kumar R.', photo: 'student1.png' },
                        { name: 'Manoj K.', photo: 'student2.png' }
                    ]
                },
                {
                    prize: '2ND PRIZE', badgeClass: 'winner-card__badge--2nd', trophy: '🥈', className: 'II B.Sc Data Science', department: 'Data Science', congrats: '"Brilliant teamwork and remarkable analytical skills!"',
                    members: [
                        { name: 'Sathish M.', photo: 'student3.png' },
                        { name: 'Vikram S.', photo: 'student4.png' }
                    ]
                },
                {
                    prize: '3RD PRIZE', badgeClass: 'winner-card__badge--3rd', trophy: '🥉', className: 'I B.Sc Data Science', department: 'Data Science', congrats: '"Impressive dedication and knowledge!"',
                    members: [
                        { name: 'Karthik T.', photo: 'student1.png' },
                        { name: 'Ajay R.', photo: 'student2.png' }
                    ]
                }
            ]
        },
        paper: {
            label: 'Paper Presentation',
            winners: [
                {
                    prize: '1ST PRIZE', badgeClass: 'winner-card__badge--1st', trophy: '🥇', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Exceptional research and presentation — truly inspiring!"',
                    members: [
                        { name: 'Deepika R.', photo: 'student4.png' },
                        { name: 'Divya R.', photo: 'student3.png' }
                    ]
                },
                {
                    prize: '2ND PRIZE', badgeClass: 'winner-card__badge--2nd', trophy: '🥈', className: 'II B.Sc Data Science', department: 'Data Science', congrats: '"A well-structured and insightful paper — great work!"',
                    members: [
                        { name: 'Meena S.', photo: 'student2.png' },
                        { name: 'Kavitha M.', photo: 'student1.png' }
                    ]
                },
                {
                    prize: '2ND PRIZE', badgeClass: 'winner-card__badge--2nd', trophy: '🥈', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Excellent analysis and compelling delivery!"',
                    members: [
                        { name: 'Priya N.', photo: 'student3.png' },
                        { name: 'Ananya V.', photo: 'student4.png' }
                    ]
                },
                {
                    prize: '3RD PRIZE', badgeClass: 'winner-card__badge--3rd', trophy: '🥉', className: 'I B.Sc Data Science', department: 'Data Science', congrats: '"Remarkable analytical depth — keep pushing boundaries!"',
                    members: [
                        { name: 'Harish D.', photo: 'student1.png' },
                        { name: 'Surya P.', photo: 'student2.png' }
                    ]
                }
            ]
        },
        treasure: {
            label: 'Treasure Hunt',
            winners: [
                {
                    prize: '1ST PRIZE', badgeClass: 'winner-card__badge--1st', trophy: '🥇', className: 'II B.Sc Data Science', department: 'Data Science', congrats: '"Master navigators — found every clue with speed!"',
                    members: [
                        { name: 'Ravi S.', photo: 'student2.png' },
                        { name: 'Surya P.', photo: 'student1.png' }
                    ]
                },
                {
                    prize: '2ND PRIZE', badgeClass: 'winner-card__badge--2nd', trophy: '🥈', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Sharp instincts and great teamwork — well done!"',
                    members: [
                        { name: 'Kavitha M.', photo: 'student4.png' },
                        { name: 'Meena S.', photo: 'student3.png' }
                    ]
                },
                {
                    prize: '3RD PRIZE', badgeClass: 'winner-card__badge--3rd', trophy: '🥉', className: 'I B.Sc Data Science', department: 'Data Science', congrats: '"Adventurous spirit and quick thinking — excellent!"',
                    members: [
                        { name: 'Ajay R.', photo: 'student2.png' },
                        { name: 'Sathish M.', photo: 'student4.png' }
                    ]
                }
            ]
        },
        poster: {
            label: 'Digital Post Making',
            winners: [
                {
                    prize: '1ST PRIZE', badgeClass: 'winner-card__badge--1st', trophy: '🥇', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Stunning visual storytelling — creativity at its finest!"',
                    members: [
                        { name: 'Ananya V.', photo: 'student2.png' }
                    ]
                },
                {
                    prize: '2ND PRIZE', badgeClass: 'winner-card__badge--2nd', trophy: '🥈', className: 'II B.Sc Data Science', department: 'Data Science', congrats: '"Eye-catching design with a powerful message — bravo!"',
                    members: [
                        { name: 'Harish D.', photo: 'student3.png' }
                    ]
                },
                {
                    prize: '3RD PRIZE', badgeClass: 'winner-card__badge--3rd', trophy: '🥉', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Creative flair and technical skill — beautiful work!"',
                    members: [
                        { name: 'Divya R.', photo: 'student4.png' }
                    ]
                }
            ]
        },
        debug: {
            label: 'Debugging',
            winners: [
                {
                    prize: '1ST PRIZE', badgeClass: 'winner-card__badge--1st', trophy: '🥇', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Bug-hunting genius — nothing escapes your keen eye!"',
                    members: [
                        { name: 'Karthik T.', photo: 'student1.png' }
                    ]
                },
                {
                    prize: '2ND PRIZE', badgeClass: 'winner-card__badge--2nd', trophy: '🥈', className: 'II B.Sc Data Science', department: 'Data Science', congrats: '"Methodical and precise — a natural-born debugger!"',
                    members: [
                        { name: 'Meena S.', photo: 'student4.png' }
                    ]
                },
                {
                    prize: '3RD PRIZE', badgeClass: 'winner-card__badge--3rd', trophy: '🥉', className: 'III B.Sc Data Science', department: 'Data Science', congrats: '"Fast fixes and clean solutions — impressive debugging!"',
                    members: [
                        { name: 'Ajay R.', photo: 'student2.png' }
                    ]
                }
            ]
        }
    };

    let currentEvent = 'quiz';
    let currentIndex = 0;
    let isTransitioning = false;

    // DOM refs
    const badge = document.getElementById('winnerBadge');
    const photoContainer = document.getElementById('winnerPhotoContainer');
    const nameEl = document.getElementById('winnerName');
    const classEl = document.getElementById('winnerClass');
    const deptEl = document.getElementById('winnerDept');
    const congratsEl = document.getElementById('winnerCongrats');
    const trophyEl = document.getElementById('winnerTrophy');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const navDotsContainer = document.getElementById('navDots');
    const eventTabs = document.querySelectorAll('.event-tab');
    const eventLabel = document.getElementById('currentEventLabel');

    function getWinners() {
        return allEvents[currentEvent].winners;
    }

    function renderDots() {
        const winners = getWinners();
        navDotsContainer.innerHTML = ''; // clear old dots
        winners.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.className = 'winner-nav__dot';
            if (i === currentIndex) dot.classList.add('winner-nav__dot--active');
            dot.dataset.index = i;
            dot.addEventListener('click', () => {
                transitionTo(i);
            });
            navDotsContainer.appendChild(dot);
        });
    }

    function updateDotsState() {
        const dots = navDotsContainer.querySelectorAll('.winner-nav__dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('winner-nav__dot--active', i === currentIndex);
        });
    }

    function renderWinner(index) {
        const winners = getWinners();
        const w = winners[index];

        badge.textContent = w.prize;
        badge.className = 'winner-card__badge ' + w.badgeClass;

        // Render Photos
        photoContainer.innerHTML = '';
        w.members.forEach(member => {
            const wrapper = document.createElement('div');
            wrapper.className = 'winner-card__photo-wrapper';
            const img = document.createElement('img');
            img.className = 'winner-card__photo';
            img.src = member.photo;
            img.alt = member.name;
            wrapper.appendChild(img);
            photoContainer.appendChild(wrapper);
        });

        // Adjust class based on member count for styling
        if (w.members.length > 1) {
            photoContainer.classList.add('team-photos');
            photoContainer.classList.remove('solo-photo');
        } else {
            photoContainer.classList.add('solo-photo');
            photoContainer.classList.remove('team-photos');
        }

        // Render Names (join if multiple)
        const names = w.members.map(m => m.name).join(' & ');
        nameEl.textContent = names;

        classEl.innerHTML = `Class: <span>${w.className}</span>`;
        deptEl.innerHTML = `Department: <span>${w.department}</span>`;
        congratsEl.textContent = w.congrats;
        trophyEl.textContent = w.trophy;

        // Disable/enable buttons
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === winners.length - 1;

        updateDotsState();
    }

    function transitionTo(newIndex) {
        const winners = getWinners();
        if (isTransitioning || newIndex === currentIndex) return;
        if (newIndex < 0 || newIndex >= winners.length) return;
        isTransitioning = true;

        card.classList.add('transitioning');

        setTimeout(() => {
            currentIndex = newIndex;
            renderWinner(currentIndex);
            card.classList.remove('transitioning');
            card.style.animation = 'none';
            card.offsetHeight; // force reflow
            card.style.animation = '';

            launchConfetti();
            isTransitioning = false;
        }, 400);
    }

    function switchEvent(eventKey) {
        if (eventKey === currentEvent) return;
        isTransitioning = true;

        // Update tab styles
        eventTabs.forEach(tab => {
            tab.classList.toggle('event-tab--active', tab.dataset.event === eventKey);
        });

        // Update label
        eventLabel.textContent = allEvents[eventKey].label;

        // Animate card out, then in
        card.classList.add('transitioning');
        setTimeout(() => {
            currentEvent = eventKey;
            currentIndex = 0;
            renderDots(); // Re-render dots based on new event count
            renderWinner(0);
            card.classList.remove('transitioning');
            card.style.animation = 'none';
            card.offsetHeight;
            card.style.animation = '';

            launchConfetti();
            isTransitioning = false;
        }, 400);
    }

    // Event listeners
    nextBtn.addEventListener('click', () => transitionTo(currentIndex + 1));
    prevBtn.addEventListener('click', () => transitionTo(currentIndex - 1));

    eventTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            switchEvent(tab.dataset.event);
        });
    });

    // Initial render + confetti
    renderDots();
    renderWinner(0);
    setTimeout(() => launchConfetti(), 600);
})();


// ==============================================
// Confetti Animation Engine (Winners page)
// ==============================================
let confettiPieces = [];
let confettiAnimId = null;

function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    confettiPieces = [];
    const colors = ['#fbbf24', '#00f0ff', '#ff00e5', '#a855f7', '#22d3ee', '#f43f5e', '#10b981'];
    const PIECE_COUNT = 120;

    for (let i = 0; i < PIECE_COUNT; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 3,
            vy: Math.random() * 4 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 8,
            opacity: 1,
            type: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;

        confettiPieces.forEach(p => {
            if (p.opacity <= 0) return;
            alive = true;

            p.x += p.vx;
            p.vy += 0.04;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;

            if (p.y > canvas.height * 0.75) {
                p.opacity -= 0.015;
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.globalAlpha = Math.max(0, p.opacity);

            if (p.type === 'rect') {
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            }

            ctx.restore();
        });

        if (alive) {
            confettiAnimId = requestAnimationFrame(animateConfetti);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animateConfetti();
}
