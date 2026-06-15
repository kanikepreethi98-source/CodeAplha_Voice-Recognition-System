/**
 * Voice Recognition System Portfolio - Client Side Logic
 * Includes: Typing Effect, Mobile Drawer, Scroll Effects, Animated Counters,
 * Web Speech API integration, Custom Canvas Wave, and Chart.js integration.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Navigation & Scroll Effects
       ========================================================================== */
    const header = document.querySelector('.header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const sections = document.querySelectorAll('section');

    // Header class adjustment on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveLink();
        triggerReveal();
        triggerCounters();
    });

    // Mobile Hamburger Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        mobileDrawer.classList.toggle('open');
    });

    // Close mobile drawer when clicking links
    const closeDrawer = () => {
        mobileToggle.classList.remove('active');
        mobileDrawer.classList.remove('open');
    };
    mobileNavLinks.forEach(link => link.addEventListener('click', closeDrawer));

    // Highlight active link matching current section in viewport
    function highlightActiveLink() {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // Scroll reveal setup
    const revealElements = document.querySelectorAll('.about-card, .feature-card, .workflow-step, .tech-card, .app-card, .stat-counter-card, .performance-charts, .faq-item, .architecture-diagram');
    revealElements.forEach(el => el.classList.add('reveal'));

    function triggerReveal() {
        revealElements.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    }
    // Initial call to reveal elements in view
    setTimeout(triggerReveal, 200);


    /* ==========================================================================
       2. Hero Section Typing Animation
       ========================================================================== */
    const typingTextEl = document.getElementById('typing-text');
    const phrases = [
        "recognizing voice commands",
        "detecting specific keywords",
        "converting speech into actions",
        "powering hands-free systems",
        "enabling voice accessibility"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            typingTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deleting
        } else {
            typingTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // standard typing
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1500; // pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // pause before next phrase
        }

        setTimeout(typeEffect, typingSpeed);
    }
    if (typingTextEl) {
        typeEffect();
    }


    /* ==========================================================================
       3. Animated Numbers (Counters)
       ========================================================================== */
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    function triggerCounters() {
        if (countersAnimated) return;
        
        const statsSection = document.getElementById('results');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            countersAnimated = true;
            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const stepTime = 30;
                const steps = duration / stepTime;
                const increment = target / steps;
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target % 1 === 0 ? Math.floor(target) : target.toFixed(1);
                        clearInterval(timer);
                    } else {
                        counter.textContent = target % 1 === 0 ? Math.floor(current) : current.toFixed(1);
                    }
                }, stepTime);
            });
        }
    }


    /* ==========================================================================
       4. Canvas Voice Wave Visualizer
       ========================================================================== */
    const canvas = document.getElementById('wave-canvas');
    const ctx = canvas.getContext('2d');
    let animationId;
    let waveOffset = 0;
    let waveIntensity = 0.15; // default idle intensity
    let waveSpeed = 0.05;
    let waveColor = 'rgba(59, 130, 246, 0.4)'; // blue default

    function resizeCanvas() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Render loop for organic assistants waves
    function drawWave() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const width = canvas.width;
        const height = canvas.height;
        const midY = height / 2;

        // Draw multiple overlapping waves
        drawSineWave(midY, 12, 0.015, waveOffset, 'rgba(59, 130, 246, 0.25)'); // Base blue
        drawSineWave(midY, 18, 0.01, -waveOffset * 0.8, 'rgba(168, 85, 247, 0.2)'); // Purple
        drawSineWave(midY, 8, 0.02, waveOffset * 1.5, 'rgba(6, 182, 212, 0.35)'); // Cyan
        drawSineWave(midY, 5, 0.03, -waveOffset * 1.2, 'rgba(236, 72, 153, 0.15)'); // Pink

        waveOffset += waveSpeed;
        animationId = requestAnimationFrame(drawWave);
    }

    function drawSineWave(midY, amplitude, frequency, offset, color) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;

        // Apply visual logic based on user interaction (listening vs idle)
        const currentAmp = amplitude * (waveIntensity * 5);

        for (let x = 0; x < canvas.width; x++) {
            // Apply gaussian envelope so wave dies down at boundaries (fades to left and right)
            const envelope = Math.sin((x / canvas.width) * Math.PI);
            const y = midY + Math.sin(x * frequency + offset) * currentAmp * envelope;
            
            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    }
    drawWave();


    /* ==========================================================================
       5. Web Speech API & Action Simulation
       ========================================================================== */
    const micBtn = document.getElementById('mic-btn');
    const startBtn = document.getElementById('start-listen-btn');
    const stopBtn = document.getElementById('stop-listen-btn');
    const speechTranscript = document.getElementById('speech-transcript');
    const detectedCommand = document.getElementById('detected-command');
    const confidenceMetric = document.getElementById('confidence-metric');
    
    const statusLight = document.getElementById('status-light');
    const statusText = document.getElementById('status-text');

    const simStatusIndicator = document.getElementById('sim-status-indicator');
    const executionLog = document.getElementById('execution-log');

    // Simulated Dashboard Widgets
    const widgetLights = document.getElementById('sim-widget-lights');
    const widgetMusic = document.getElementById('sim-widget-music');
    const widgetThermo = document.getElementById('sim-widget-thermostat');
    const lightState = document.getElementById('light-state');
    const musicState = document.getElementById('music-state');
    const thermostatVal = document.getElementById('thermostat-val');

    let recognition;
    let isListening = false;

    // Check speech API support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setListeningState(true);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const confidence = event.results[0][0].confidence;
            processSpeechResult(transcript, confidence);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            writeLog(`[Error] Engine error: ${event.error}`);
            setListeningState(false);
            if (event.error === 'not-allowed') {
                speechTranscript.innerHTML = `<span class="text-danger">Permission denied. Please grant microphone access or use the Command Dashboard templates to test the system.</span>`;
            }
        };

        recognition.onend = () => {
            setListeningState(false);
        };
    } else {
        console.warn("Speech recognition API not supported in this browser.");
        writeLog("[System Warning] Web Speech API not supported. Simulation mode active.");
    }

    // Toggle Listening
    function toggleListening() {
        if (!SpeechRecognition) {
            writeLog("[Simulation] Listening started (Microphone mock)...");
            simulateListening();
            return;
        }

        if (isListening) {
            recognition.stop();
        } else {
            try {
                recognition.start();
            } catch (err) {
                console.error(err);
                setListeningState(false);
            }
        }
    }

    function simulateListening() {
        setListeningState(true);
        speechTranscript.innerHTML = `<em>Listening for commands (Mock Mode)... Speak now or click a template.</em>`;
        
        // Simulates speech end after 5 seconds if no template is clicked
        setTimeout(() => {
            if (isListening) {
                setListeningState(false);
                speechTranscript.innerHTML = `<em>Simulation ended. No voice detected. Try clicking templates on the right panel.</em>`;
            }
        }, 5000);
    }

    function setListeningState(listening) {
        isListening = listening;
        if (listening) {
            micBtn.classList.add('recording');
            startBtn.disabled = true;
            stopBtn.disabled = false;
            statusLight.className = "status-pulse listening";
            statusText.textContent = "Listening...";
            
            // Speed up wave visualization
            waveIntensity = 0.8;
            waveSpeed = 0.12;
            waveColor = 'rgba(239, 68, 68, 0.6)'; // red
        } else {
            micBtn.classList.remove('recording');
            startBtn.disabled = false;
            stopBtn.disabled = true;
            statusLight.className = "status-pulse";
            statusText.textContent = "Standby";

            // Restore idle wave values
            waveIntensity = 0.15;
            waveSpeed = 0.05;
            waveColor = 'rgba(59, 130, 246, 0.4)';
        }
    }

    micBtn.addEventListener('click', toggleListening);
    startBtn.addEventListener('click', () => { if (!isListening) toggleListening(); });
    stopBtn.addEventListener('click', () => { if (isListening) toggleListening(); });

    // Click Templates logic
    const templates = document.querySelectorAll('.template-card');
    templates.forEach(card => {
        card.addEventListener('click', () => {
            const simulatedText = card.getAttribute('data-cmd');
            writeLog(`[Input] User clicked command template: "${simulatedText}"`);
            
            // Flash listening wave briefly before executing
            setListeningState(true);
            speechTranscript.textContent = `"${simulatedText}"`;
            
            setTimeout(() => {
                setListeningState(false);
                processSpeechResult(simulatedText, 0.98);
            }, 800);
        });
    });

    // Main speech parsing logic
    function processSpeechResult(transcript, confidence) {
        const text = transcript.toLowerCase().trim();
        speechTranscript.textContent = `"${transcript}"`;
        confidenceMetric.textContent = `${(confidence * 100).toFixed(2)}%`;
        
        statusLight.className = "status-pulse success";
        statusText.textContent = "Recognized";

        // Parse intents / keywords
        let matchedCommand = 'unknown';

        if (text.includes('lights') || text.includes('turn on lights') || text.includes('turn off lights')) {
            matchedCommand = 'toggle lights';
            handleLightsToggle(text);
        } else if (text.includes('music') || text.includes('play music') || text.includes('stop music') || text.includes('pause music')) {
            matchedCommand = 'control music';
            handleMusicControl(text);
        } else if (text.includes('status') || text.includes('show status') || text.includes('system check')) {
            matchedCommand = 'system status';
            handleStatusCheck();
        } else if (text.includes('temperature') || text.includes('set temperature') || text.includes('thermostat')) {
            matchedCommand = 'set temp';
            handleTemperature(text);
        } else if (text.includes('dashboard') || text.includes('open dashboard')) {
            matchedCommand = 'nav dashboard';
            handleDashboardNav();
        } else {
            writeLog(`[Warning] Query parsed. Text matched no trigger signatures.`);
            detectedCommand.textContent = "Unknown Keyword";
            detectedCommand.className = "detected-badge";
            
            simStatusIndicator.textContent = "Failed";
            simStatusIndicator.className = "sim-indicator";
            return;
        }

        detectedCommand.textContent = matchedCommand.toUpperCase();
        detectedCommand.className = "detected-badge active";
        
        // Trigger widget glow animation reset
        setTimeout(() => {
            statusLight.className = "status-pulse";
            statusText.textContent = "Standby";
        }, 3000);
    }

    // Action execution functions
    function handleLightsToggle(text) {
        simStatusIndicator.textContent = "Executing...";
        simStatusIndicator.className = "sim-indicator running";
        
        widgetLights.classList.add('glow-widget');
        setTimeout(() => widgetLights.classList.remove('glow-widget'), 2000);

        if (text.includes('off') || (lightState.textContent === 'ON' && !text.includes('on'))) {
            lightState.textContent = 'OFF';
            lightState.className = 'widget-value text-muted';
            writeLog('[Action] Smart Light system set to state: DEACTIVATED.');
        } else {
            lightState.textContent = 'ON';
            lightState.className = 'widget-value on';
            writeLog('[Action] Smart Light system set to state: ACTIVATED.');
        }
        
        setTimeout(() => {
            simStatusIndicator.textContent = "Success";
            simStatusIndicator.className = "sim-indicator success";
        }, 1000);
    }

    function handleMusicControl(text) {
        simStatusIndicator.textContent = "Executing...";
        simStatusIndicator.className = "sim-indicator running";
        
        widgetMusic.classList.add('glow-widget');
        setTimeout(() => widgetMusic.classList.remove('glow-widget'), 2000);

        if (text.includes('stop') || text.includes('pause') || (musicState.textContent === 'PLAYING' && !text.includes('play'))) {
            musicState.textContent = 'PAUSED';
            musicState.className = 'widget-value text-muted';
            writeLog('[Action] Multimedia player set to state: PAUSED.');
        } else {
            musicState.textContent = 'PLAYING';
            musicState.className = 'widget-value active';
            writeLog('[Action] Multimedia player set to state: STREAMING.');
        }

        setTimeout(() => {
            simStatusIndicator.textContent = "Success";
            simStatusIndicator.className = "sim-indicator success";
        }, 1000);
    }

    function handleTemperature(text) {
        simStatusIndicator.textContent = "Executing...";
        simStatusIndicator.className = "sim-indicator running";
        
        widgetThermo.classList.add('glow-widget');
        setTimeout(() => widgetThermo.classList.remove('glow-widget'), 2000);

        // Try extracting numbers
        const numbers = text.match(/\d+/);
        let targetTemp = 72;
        if (numbers) {
            targetTemp = parseInt(numbers[0]);
        } else {
            // cycle between random configurations for simulation purposes
            targetTemp = Math.floor(Math.random() * (78 - 66 + 1)) + 66;
        }

        thermostatVal.textContent = `${targetTemp}°F`;
        thermostatVal.className = 'widget-value active';
        writeLog(`[Action] HVAC Controller adjusted reference values to: ${targetTemp}°F.`);

        setTimeout(() => {
            simStatusIndicator.textContent = "Success";
            simStatusIndicator.className = "sim-indicator success";
        }, 1000);
    }

    function handleStatusCheck() {
        simStatusIndicator.textContent = "Running Audit...";
        simStatusIndicator.className = "sim-indicator running";
        writeLog('[Action] Initializing audio hardware diagnostic checks...');

        setTimeout(() => {
            writeLog('[Diagnostic] Web Speech Buffers: OK, Canvas FrameRate: 60FPS, SNR Margin: 12dB.');
            simStatusIndicator.textContent = "Success";
            simStatusIndicator.className = "sim-indicator success";
        }, 1200);
    }

    function handleDashboardNav() {
        simStatusIndicator.textContent = "Navigating...";
        simStatusIndicator.className = "sim-indicator running";
        writeLog('[Action] Switching layout views. Transitioning viewport to Statistics page...');
        
        setTimeout(() => {
            document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
            simStatusIndicator.textContent = "Success";
            simStatusIndicator.className = "sim-indicator success";
        }, 1000);
    }

    function writeLog(text) {
        executionLog.textContent = text;
    }


    /* ==========================================================================
       6. Chart.js Performance Data Visuals
       ========================================================================== */
    const chartCtx = document.getElementById('performanceChart');
    if (chartCtx) {
        const accuracyData = [82.5, 87.1, 91.4, 94.2, 95.8, 97.5, 98.2];
        const epochLabels = ['Epoch 10', 'Epoch 20', 'Epoch 30', 'Epoch 40', 'Epoch 50', 'Epoch 60', 'Final Model'];
        
        new Chart(chartCtx, {
            type: 'line',
            data: {
                labels: epochLabels,
                datasets: [{
                    label: 'Recognition Accuracy (%)',
                    data: accuracyData,
                    borderColor: '#a855f7',
                    backgroundColor: 'rgba(168, 85, 247, 0.15)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#ffffff',
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#94a3b8',
                            font: { family: 'Outfit', size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 75,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }


    /* ==========================================================================
       7. FAQ Accordions
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            
            // Toggle active state
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
});
