(() => {
    'use strict';

    const STORAGE_KEY = 'flow_studio_v1';
    const RING_CIRCUMFERENCE = 2 * Math.PI * 98; // ~615.75

    const CHAMBER_CUES = [
        'Keep moving — forward momentum over perfection.',
        'Switch off the part of your brain that observes.',
        'Follow the work wherever it naturally turns.',
        'Calm and collected, with steady forward motion.',
        'Leave judgment for after the bell.'
    ];

    const PRINCIPLE_TIPS = {
        '1': 'Principle 01 · Recalibrate enjoyment vs. stretch.',
        '2': 'Principle 02 · Close stray tabs & silence devices.',
        '3': 'Principle 03 · Stage research notes before starting.',
        '4': 'Principle 04 · Protect a solo acoustic perimeter.',
        '5': 'Principle 05 · Release outcome expectations before entry.',
        '6': 'Principle 06 · Keep Time-Blind Mode on to drop clock-watching.',
        '7': 'Principle 07 · Write or act continuously; avoid pausing to judge.',
        '8': 'Principle 08 · Try Forward-Only or Veil mode to quiet self-critique.'
    };

    const $ = (id) => document.getElementById(id);

    const defaultState = {
        dailyFlowTime: '08:30',
        sessions: [],
        draftPrepare: {
            activity: '',
            category: 'Writing',
            enjoyment: 4,
            challenge: 4,
            prepNotes: '',
            soundType: 'silence',
            ambientVolume: 0.35,
            durationMin: 30,
            mode: 'companion',
            timeBlind: true,
            released: false
        }
    };

    let state = loadState();

    // Runtime state (not persisted mid-timer)
    let prepInterval = null;
    let prepRemainingSec = 300;
    let prepRunning = false;

    let sessionActive = false;
    let sessionPaused = false;
    let sessionInterval = null;
    let cueInterval = null;
    let totalDurationSec = 1800;
    let remainingSec = 1800;
    let sessionStartMs = 0;
    let elapsedActiveSec = 0;
    let peekTimeout = null;
    let momentumIdleTimer = null;
    let momentumBarTimer = null;
    let backspaceHintTimer = null;
    let cueIndex = 0;

    // Web Audio engine
    let audioCtx = null;
    let ambientMasterGain = null;
    let ambientNodes = [];
    let isPreviewPlaying = false;
    let isChamberSoundOn = false;

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return structuredCloneSafe(defaultState);
            const parsed = JSON.parse(raw);
            return {
                dailyFlowTime: parsed.dailyFlowTime || '08:30',
                sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
                draftPrepare: { ...defaultState.draftPrepare, ...(parsed.draftPrepare || {}) }
            };
        } catch {
            return structuredCloneSafe(defaultState);
        }
    }

    function structuredCloneSafe(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // Storage quota fallback — keep running cleanly in memory
        }
    }

    function localDateKey(dateObj = new Date()) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function formatTimeSec(sec) {
        const s = Math.max(0, Math.floor(sec));
        const mins = Math.floor(s / 60);
        const rem = s % 60;
        return `${mins}:${String(rem).padStart(2, '0')}`;
    }

    function countWords(text) {
        const trimmed = (text || '').trim();
        if (!trimmed) return 0;
        return trimmed.split(/\s+/).length;
    }

    // -------------------------------------------------------------------------
    // AUDIO ENGINE (Synthesized Brown Noise, Soft Rain, 40 Hz Drone & Bowl Bell)
    // -------------------------------------------------------------------------
    function ensureAudioContext() {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            audioCtx = new Ctx();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function createNoiseBuffer(ctx, type) {
        const sampleRate = ctx.sampleRate;
        const length = sampleRate * 4;
        const buffer = ctx.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);

        if (type === 'brown') {
            let lastOut = 0.0;
            for (let i = 0; i < length; i++) {
                const white = Math.random() * 2 - 1;
                lastOut = (lastOut + 0.02 * white) / 1.02;
                data[i] = lastOut * 3.0;
            }
        } else {
            // Pink/rain-textured filtered noise buffer
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < length; i++) {
                const white = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + white * 0.0555179;
                b1 = 0.99332 * b1 + white * 0.0750759;
                b2 = 0.96900 * b2 + white * 0.1538520;
                b3 = 0.86650 * b3 + white * 0.3104856;
                b4 = 0.55000 * b4 + white * 0.5329522;
                b5 = -0.7616 * b5 - white * 0.0168980;
                data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
                b6 = white * 0.115926;
            }
        }
        return buffer;
    }

    function stopAmbientAudio() {
        if (ambientMasterGain && audioCtx) {
            try {
                const now = audioCtx.currentTime;
                ambientMasterGain.gain.cancelScheduledValues(now);
                ambientMasterGain.gain.setValueAtTime(ambientMasterGain.gain.value, now);
                ambientMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
            } catch {
                // ignore
            }
        }
        const nodesToStop = ambientNodes.slice();
        ambientNodes = [];
        setTimeout(() => {
            nodesToStop.forEach((n) => {
                try { if (typeof n.stop === 'function') n.stop(); } catch {}
                try { n.disconnect(); } catch {}
            });
        }, 220);
    }

    function startAmbientAudio(soundType, volume) {
        stopAmbientAudio();
        if (soundType === 'silence') return false;

        const ctx = ensureAudioContext();
        if (!ctx) return false;

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.gain.linearRampToValueAtTime(Math.max(0.02, volume * 0.45), ctx.currentTime + 0.35);
        master.connect(ctx.destination);
        ambientMasterGain = master;

        if (soundType === 'brown' || soundType === 'rain') {
            const src = ctx.createBufferSource();
            src.buffer = createNoiseBuffer(ctx, soundType === 'brown' ? 'brown' : 'rain');
            src.loop = true;

            const filter = ctx.createBiquadFilter();
            filter.type = soundType === 'brown' ? 'lowpass' : 'bandpass';
            filter.frequency.value = soundType === 'brown' ? 380 : 1050;
            filter.Q.value = soundType === 'brown' ? 0.7 : 0.45;

            src.connect(filter);
            filter.connect(master);
            src.start();
            ambientNodes.push(src, filter, master);
        } else if (soundType === 'drone') {
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const subGain = ctx.createGain();
            osc1.type = 'sine';
            osc1.frequency.value = 110; // warm A2
            osc2.type = 'sine';
            osc2.frequency.value = 150; // 40 Hz gentle beat difference
            subGain.gain.value = 0.28;

            osc1.connect(subGain);
            osc2.connect(subGain);
            subGain.connect(master);
            osc1.start();
            osc2.start();
            ambientNodes.push(osc1, osc2, subGain, master);
        }
        return true;
    }

    function updateAmbientVolume(vol) {
        if (ambientMasterGain && audioCtx) {
            const now = audioCtx.currentTime;
            ambientMasterGain.gain.setTargetAtTime(Math.max(0.02, vol * 0.45), now, 0.08);
        }
    }

    function playAcousticBell() {
        const ctx = ensureAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const partials = [
            { freq: 293.66, amp: 0.22, dur: 4.2 },
            { freq: 587.33, amp: 0.09, dur: 3.0 },
            { freq: 880.00, amp: 0.04, dur: 2.2 }
        ];

        partials.forEach((p) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(p.freq, now);
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(p.amp, now + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + p.dur + 0.1);
        });
    }

    // -------------------------------------------------------------------------
    // NAVIGATION
    // -------------------------------------------------------------------------
    function switchTab(tabName) {
        document.querySelectorAll('#navTabs .nav-tab').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        document.querySelectorAll('.tab-panel').forEach((panel) => {
            panel.classList.toggle('active', panel.id === `tab-${tabName}`);
        });
        if (tabName === 'practice') {
            renderPracticeView();
        }
    }

    // -------------------------------------------------------------------------
    // VIEW 1: PREPARE CALIBRATION & READINESS
    // -------------------------------------------------------------------------
    function updateFlowChannelUI() {
        const enjoyment = Number($('enjoymentSlider').value);
        const challenge = Number($('challengeSlider').value);

        $('enjoymentValue').textContent = `${enjoyment} / 5`;
        $('challengeValue').textContent = `${challenge} / 5`;

        // Map 1..5 to SVG 120x120 box (x: challenge 16..104, y: enjoyment 104..16)
        const cx = 16 + ((challenge - 1) / 4) * 88;
        const cy = 104 - ((enjoyment - 1) / 4) * 88;
        const dot = $('flowQuadrantDot');
        dot.setAttribute('cx', String(cx));
        dot.setAttribute('cy', String(cy));

        const badge = $('flowChannelBadge');
        const advice = $('flowChannelAdvice');

        if (enjoyment <= 2 && challenge <= 2) {
            badge.textContent = 'Apathy / Low Pull';
            badge.className = 'channel-badge warn';
            advice.textContent = 'Pick something you genuinely love or raise the creative stakes.';
            dot.setAttribute('fill', '#b85d3b');
        } else if (enjoyment <= 2 && challenge >= 3) {
            badge.textContent = 'Strain / Chore Risk';
            badge.className = 'channel-badge warn';
            advice.textContent = 'Find an angle that sparks curiosity—or shrink the scope so it feels inviting.';
            dot.setAttribute('fill', '#b85d3b');
        } else if (challenge <= 2 && enjoyment >= 3) {
            badge.textContent = 'Too Comfortable';
            badge.className = 'channel-badge warn';
            advice.textContent = 'If it feels too easy or tedious, add a modest creative constraint to grow.';
            dot.setAttribute('fill', '#b85d3b');
        } else {
            badge.textContent = 'In the Flow Channel';
            badge.className = 'channel-badge';
            advice.textContent = 'Engaging and growth-stretching. Ready for deep immersion.';
            dot.setAttribute('fill', '#3d5a4c');
        }

        state.draftPrepare.enjoyment = enjoyment;
        state.draftPrepare.challenge = challenge;
        saveState();
        updateReadiness();
    }

    function updateReadiness() {
        const s1 = $('activityInput').value.trim().length > 0 && Number($('enjoymentSlider').value) >= 3 && Number($('challengeSlider').value) >= 3;
        const s2 = $('chkPhone').checked && $('chkTabs').checked && $('chkNotifs').checked;
        const s3 = $('chkResearchReady').checked;
        const s4 = $('chkSoloSpace').checked;
        const s5 = Boolean(state.draftPrepare.released);
        const s6 = Number($('customMinutes').value) >= 5;

        const flags = [s1, s2, s3, s4, s5, s6];
        flags.forEach((done, idx) => {
            const card = document.querySelector(`.ritual-card[data-step="${idx + 1}"]`);
            if (card) card.classList.toggle('completed', done);
        });

        const count = flags.filter(Boolean).length;
        const badge = $('readinessBadge');
        badge.textContent = `${count} / 6 ready`;
        badge.classList.toggle('ready', count === 6);
    }

    function updateDailyWindowHeader() {
        const t = state.dailyFlowTime || '08:30';
        const todayDone = state.sessions.some((s) => s.dateKey === localDateKey());
        $('dailyWindowPill').textContent = todayDone ? `Daily ${t} · Done today` : `Daily window: ${t}`;
    }

    // Prep Buffer Timer (Step 03)
    function togglePrepTimer() {
        const btn = $('prepTimerBtn');
        if (prepRunning) {
            clearInterval(prepInterval);
            prepInterval = null;
            prepRunning = false;
            btn.textContent = 'Resume Prep Buffer';
            return;
        }
        if (prepRemainingSec <= 0) prepRemainingSec = 300;
        prepRunning = true;
        btn.textContent = 'Pause Prep Buffer';
        prepInterval = setInterval(() => {
            prepRemainingSec -= 1;
            $('prepTimerDisplay').textContent = formatTimeSec(prepRemainingSec);
            if (prepRemainingSec <= 0) {
                clearInterval(prepInterval);
                prepInterval = null;
                prepRunning = false;
                btn.textContent = 'Prep Buffer Complete';
                $('chkResearchReady').checked = true;
                updateReadiness();
                playAcousticBell();
            }
        }, 1000);
    }

    // Expectation Release Ritual (Step 05)
    function triggerLetGo() {
        const input = $('expectationInput');
        const status = $('releaseStatus');
        const hadText = input.value.trim().length > 0;

        input.classList.add('releasing');
        setTimeout(() => {
            input.value = '';
            input.classList.remove('releasing');
            state.draftPrepare.released = true;
            saveState();
            status.textContent = hadText
                ? 'Released — follow the work wherever it naturally leads.'
                : 'Expectations set aside — stay open to a road less traveled.';
            updateReadiness();
        }, 420);
    }

    function resetPrepareForm() {
        $('activityInput').value = '';
        $('enjoymentSlider').value = 4;
        $('challengeSlider').value = 4;
        $('chkPhone').checked = false;
        $('chkTabs').checked = false;
        $('chkNotifs').checked = false;
        $('prepNotes').value = '';
        $('chkResearchReady').checked = false;
        $('chkSoloSpace').checked = false;
        $('expectationInput').value = '';
        $('releaseStatus').textContent = '';

        clearInterval(prepInterval);
        prepInterval = null;
        prepRunning = false;
        prepRemainingSec = 300;
        $('prepTimerDisplay').textContent = '5:00';
        $('prepTimerBtn').textContent = 'Start 5-Min Prep Buffer';

        if (isPreviewPlaying) {
            stopAmbientAudio();
            isPreviewPlaying = false;
            $('soundPreviewBtn').textContent = 'Preview Sound';
        }

        state.draftPrepare = { ...defaultState.draftPrepare };
        syncPrepareFromState();
        saveState();
        updateFlowChannelUI();
        updateReadiness();
    }

    function syncPrepareFromState() {
        const d = state.draftPrepare;
        $('activityInput').value = d.activity || '';
        $('enjoymentSlider').value = d.enjoyment ?? 4;
        $('challengeSlider').value = d.challenge ?? 4;
        $('prepNotes').value = d.prepNotes || '';
        $('customMinutes').value = d.durationMin || 30;
        $('ambientVolume').value = d.ambientVolume ?? 0.35;
        $('ambientVolumeLabel').textContent = `${Math.round((d.ambientVolume ?? 0.35) * 100)}%`;
        $('timeBlindToggle').checked = d.timeBlind !== false;

        document.querySelectorAll('#categoryPills .pill-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.category === d.category);
        });
        document.querySelectorAll('#soundPills .pill-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.sound === d.soundType);
        });
        document.querySelectorAll('#durationPills .pill-btn').forEach((btn) => {
            btn.classList.toggle('active', Number(btn.dataset.minutes) === Number(d.durationMin));
        });
        document.querySelectorAll('#modePills .pill-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.mode === d.mode);
        });

        if (d.released) {
            $('releaseStatus').textContent = 'Expectations released for this session.';
        }
    }

    // -------------------------------------------------------------------------
    // FULL-SCREEN FLOW CHAMBER
    // -------------------------------------------------------------------------
    function enterFlowChamber() {
        if (isPreviewPlaying) {
            isPreviewPlaying = false;
            $('soundPreviewBtn').textContent = 'Preview Sound';
            stopAmbientAudio();
        }
        if (prepRunning) {
            clearInterval(prepInterval);
            prepInterval = null;
            prepRunning = false;
        }

        const minutes = Math.max(1, Math.min(180, Number($('customMinutes').value) || 30));
        totalDurationSec = minutes * 60;
        remainingSec = totalDurationSec;
        elapsedActiveSec = 0;
        sessionStartMs = Date.now();
        sessionActive = true;
        sessionPaused = false;

        const title = $('activityInput').value.trim() || `${state.draftPrepare.category} Flow Session`;
        $('chamberActivityTitle').textContent = title;

        const prepText = $('prepNotes').value.trim();
        $('chamberPrepContent').textContent = prepText || 'No staged prep notes added for this session.';
        $('chamberPrepDrawer').hidden = true;
        $('chamberPrepPeekBtn').hidden = !prepText;

        // Mode setup
        const isCanvas = state.draftPrepare.mode === 'canvas';
        $('companionPanel').hidden = isCanvas;
        $('canvasPanel').hidden = !isCanvas;
        $('flowCanvasText').value = '';
        $('canvasWhisper').hidden = true;
        $('canvasBackspaceHint').hidden = true;
        $('chamberMomentumBar').classList.remove('active');
        $('chamberPauseBtn').textContent = 'Pause';

        updateChamberTimerDisplay(false);
        updateChamberSoundButton();

        // Start ambient sound if chosen
        if (state.draftPrepare.soundType !== 'silence') {
            isChamberSoundOn = startAmbientAudio(state.draftPrepare.soundType, state.draftPrepare.ambientVolume);
        } else {
            isChamberSoundOn = false;
        }
        updateChamberSoundButton();

        $('flowChamber').hidden = false;
        document.body.style.overflow = 'hidden';

        if (isCanvas) {
            setTimeout(() => $('flowCanvasText').focus(), 80);
            resetMomentumIdleWatcher();
        }

        startSessionTimers();
    }

    function startSessionTimers() {
        clearInterval(sessionInterval);
        clearInterval(cueInterval);

        cueIndex = 0;
        $('chamberCueText').textContent = CHAMBER_CUES[0];

        sessionInterval = setInterval(() => {
            if (!sessionActive || sessionPaused) return;
            remainingSec -= 1;
            elapsedActiveSec += 1;
            updateChamberTimerDisplay(false);

            if (remainingSec <= 0) {
                completeFlowChamber(true);
            }
        }, 1000);

        cueInterval = setInterval(() => {
            if (!sessionActive || sessionPaused) return;
            cueIndex = (cueIndex + 1) % CHAMBER_CUES.length;
            $('chamberCueText').textContent = CHAMBER_CUES[cueIndex];
        }, 45000);
    }

    function updateChamberTimerDisplay(forceShow) {
        const timeBlind = state.draftPrepare.timeBlind;
        const pctElapsed = totalDurationSec > 0 ? Math.min(1, Math.max(0, (totalDurationSec - remainingSec) / totalDurationSec)) : 0;
        const offset = RING_CIRCUMFERENCE * pctElapsed;
        $('breathingRingProgress').style.strokeDashoffset = String(offset.toFixed(2));

        if (!timeBlind || forceShow) {
            $('chamberTimerText').textContent = formatTimeSec(remainingSec);
        } else {
            $('chamberTimerText').textContent = sessionPaused ? 'Paused' : 'Just flow';
        }

        if (state.draftPrepare.mode === 'canvas') {
            if (timeBlind) {
                $('canvasWordCount').textContent = sessionPaused ? 'Paused' : 'Flowing';
            } else {
                const words = countWords($('flowCanvasText').value);
                $('canvasWordCount').textContent = `${words} words · ${formatTimeSec(remainingSec)}`;
            }
        }
    }

    function peekRemainingTime() {
        if (!sessionActive || !state.draftPrepare.timeBlind) return;
        clearTimeout(peekTimeout);
        updateChamberTimerDisplay(true);
        peekTimeout = setTimeout(() => {
            updateChamberTimerDisplay(false);
        }, 3000);
    }

    function togglePauseChamber() {
        if (!sessionActive) return;
        sessionPaused = !sessionPaused;
        $('chamberPauseBtn').textContent = sessionPaused ? 'Resume' : 'Pause';
        updateChamberTimerDisplay(false);
        if (sessionPaused) {
            clearTimeout(momentumIdleTimer);
            $('canvasWhisper').hidden = true;
        } else if (state.draftPrepare.mode === 'canvas') {
            resetMomentumIdleWatcher();
        }
    }

    function updateChamberSoundButton() {
        const labelMap = {
            silence: 'Silence',
            brown: 'Brown Noise',
            rain: 'Rain',
            drone: '40 Hz Drone'
        };
        const name = labelMap[state.draftPrepare.soundType] || 'Sound';
        if (state.draftPrepare.soundType === 'silence') {
            $('chamberSoundBtn').textContent = 'Sound: Off';
        } else {
            $('chamberSoundBtn').textContent = isChamberSoundOn ? `${name}: On` : `${name}: Muted`;
        }
    }

    function toggleChamberSound() {
        if (state.draftPrepare.soundType === 'silence') {
            state.draftPrepare.soundType = 'brown';
            isChamberSoundOn = startAmbientAudio('brown', state.draftPrepare.ambientVolume);
        } else if (isChamberSoundOn) {
            stopAmbientAudio();
            isChamberSoundOn = false;
        } else {
            isChamberSoundOn = startAmbientAudio(state.draftPrepare.soundType, state.draftPrepare.ambientVolume);
        }
        updateChamberSoundButton();
    }

    function toggleChamberTheme() {
        const chamber = $('flowChamber');
        const next = chamber.dataset.theme === 'dark' ? 'light' : 'dark';
        chamber.dataset.theme = next;
        $('chamberThemeBtn').textContent = next === 'dark' ? 'Light' : 'Dark';
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            $('flowChamber').requestFullscreen?.().catch(() => {});
        } else {
            document.exitFullscreen?.().catch(() => {});
        }
    }

    // Momentum & Anti-Critic Canvas Mechanics (Principles 7 & 8)
    function resetMomentumIdleWatcher() {
        clearTimeout(momentumIdleTimer);
        if (!sessionActive || sessionPaused || state.draftPrepare.mode !== 'canvas') return;
        if (!$('momentumWhisperToggle').checked) {
            $('canvasWhisper').hidden = true;
            return;
        }
        momentumIdleTimer = setTimeout(() => {
            if (sessionActive && !sessionPaused && $('momentumWhisperToggle').checked) {
                $('canvasWhisper').hidden = false;
            }
        }, 12000);
    }

    function handleCanvasInput() {
        $('canvasWhisper').hidden = true;
        $('chamberMomentumBar').classList.add('active');
        clearTimeout(momentumBarTimer);
        momentumBarTimer = setTimeout(() => {
            $('chamberMomentumBar').classList.remove('active');
        }, 1500);

        resetMomentumIdleWatcher();
        updateChamberTimerDisplay(false);
    }

    function handleCanvasKeydown(e) {
        if ($('noBackspaceToggle').checked && (e.key === 'Backspace' || e.key === 'Delete')) {
            e.preventDefault();
            $('canvasBackspaceHint').hidden = false;
            clearTimeout(backspaceHintTimer);
            backspaceHintTimer = setTimeout(() => {
                $('canvasBackspaceHint').hidden = true;
            }, 2200);
        }
    }

    function completeFlowChamber(reachedEnd) {
        sessionActive = false;
        sessionPaused = false;
        clearInterval(sessionInterval);
        clearInterval(cueInterval);
        clearTimeout(peekTimeout);
        clearTimeout(momentumIdleTimer);
        clearTimeout(momentumBarTimer);

        stopAmbientAudio();
        isChamberSoundOn = false;

        if (reachedEnd) {
            playAcousticBell();
        }

        if (document.fullscreenElement) {
            document.exitFullscreen?.().catch(() => {});
        }

        $('flowChamber').hidden = true;
        document.body.style.overflow = '';

        openDebriefModal();
    }

    // -------------------------------------------------------------------------
    // POST-FLOW DEBRIEF (PRINCIPLE 9)
    // -------------------------------------------------------------------------
    let pendingSessionDraft = null;

    function openDebriefModal() {
        const title = $('activityInput').value.trim() || `${state.draftPrepare.category} Flow Session`;
        const minutesLogged = Math.max(1, Math.round(elapsedActiveSec / 60));
        const canvasText = state.draftPrepare.mode === 'canvas' ? $('flowCanvasText').value.trim() : '';
        const words = countWords(canvasText);

        pendingSessionDraft = {
            id: `fl_${Date.now()}`,
            dateKey: localDateKey(),
            timestamp: new Date().toISOString(),
            activity: title,
            category: state.draftPrepare.category,
            durationMin: minutesLogged,
            targetMin: Number($('customMinutes').value) || 30,
            enjoyment: Number($('enjoymentSlider').value),
            challenge: Number($('challengeSlider').value),
            soundType: state.draftPrepare.soundType,
            timeBlind: state.draftPrepare.timeBlind,
            mode: state.draftPrepare.mode,
            words,
            canvasText
        };

        $('debriefActivityName').textContent = title;
        $('debriefDurationText').textContent = `${minutesLogged} min in chamber`;
        $('debriefWordSummary').textContent = canvasText ? ` · ${words} words captured` : '';
        $('debriefDraftActions').hidden = !canvasText;

        // Reset debrief inputs
        selectSinglePill('#flowDepthPills', 'deep');
        selectSinglePill('#timeLossPills', 'completely');
        document.querySelectorAll('#blockerTags .chip-btn').forEach((c) => c.classList.remove('active'));
        $('debriefNote').value = '';

        $('debriefView').hidden = false;
    }

    function selectSinglePill(containerSelector, value) {
        const btns = document.querySelectorAll(`${containerSelector} .pill-btn`);
        btns.forEach((btn) => {
            const key = Object.values(btn.dataset)[0];
            btn.classList.toggle('active', key === value);
        });
    }

    function saveDebriefSession() {
        if (!pendingSessionDraft) return;
        const depthBtn = document.querySelector('#flowDepthPills .pill-btn.active');
        const lossBtn = document.querySelector('#timeLossPills .pill-btn.active');
        const blockers = Array.from(document.querySelectorAll('#blockerTags .chip-btn.active')).map((el) => ({
            label: el.dataset.blocker,
            principle: el.dataset.principle
        }));

        const record = {
            ...pendingSessionDraft,
            flowDepth: depthBtn ? depthBtn.dataset.depth : 'partial',
            timeLoss: lossBtn ? lossBtn.dataset.timeloss : 'little',
            blockers,
            note: $('debriefNote').value.trim()
        };

        state.sessions.unshift(record);
        saveState();
        pendingSessionDraft = null;
        $('debriefView').hidden = true;
        updateDailyWindowHeader();
        switchTab('practice');
    }

    // -------------------------------------------------------------------------
    // PRACTICE TAB RENDERING
    // -------------------------------------------------------------------------
    function getMasteryStage(totalHours) {
        if (totalHours >= 50) return 'Flow Master';
        if (totalHours >= 20) return 'Deep Worker';
        if (totalHours >= 5) return 'Practitioner';
        return 'Apprentice';
    }

    function renderPracticeView() {
        $('dailyFlowTime').value = state.dailyFlowTime || '08:30';
        const todayKey = localDateKey();
        const practicedToday = state.sessions.some((s) => s.dateKey === todayKey);
        $('dailyPracticeStatus').textContent = practicedToday
            ? `Today’s dedicated practice (${state.dailyFlowTime}) is complete.`
            : `Dedicated daily anchor: ${state.dailyFlowTime}. A regular hour trains easier entry.`;

        const totalMin = state.sessions.reduce((acc, s) => acc + (Number(s.durationMin) || 0), 0);
        const totalHrs = totalMin / 60;
        const hrsWhole = Math.floor(totalMin / 60);
        const minsRem = totalMin % 60;
        $('statTotalTime').textContent = hrsWhole > 0 ? `${hrsWhole}h ${minsRem}m` : `${minsRem}m`;
        $('statSessionsCount').textContent = String(state.sessions.length);

        if (state.sessions.length > 0) {
            const flowHits = state.sessions.filter((s) => s.flowDepth === 'deep' || s.flowDepth === 'partial').length;
            $('statFlowRate').textContent = `${Math.round((flowHits / state.sessions.length) * 100)}%`;
        } else {
            $('statFlowRate').textContent = '—';
        }

        $('statMasteryStage').textContent = getMasteryStage(totalHrs);
        const pct = Math.min(100, (totalHrs / 50) * 100);
        $('masteryProgressFill').style.width = `${pct.toFixed(1)}%`;
        $('masteryHoursLabel').textContent = `${totalHrs.toFixed(1)} / 50.0 hrs toward Flow Master`;

        renderCalendar28Days();
        renderBlockerBreakdown();
        renderSessionHistory();
        updateDailyWindowHeader();
    }

    function renderCalendar28Days() {
        const grid = $('practiceCalendarGrid');
        grid.innerHTML = '';

        const byDate = {};
        state.sessions.forEach((s) => {
            if (!byDate[s.dateKey]) byDate[s.dateKey] = [];
            byDate[s.dateKey].push(s);
        });

        const today = new Date();
        for (let i = 27; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const key = localDateKey(d);
            const cell = document.createElement('div');
            cell.className = 'cal-day';
            if (i === 0) cell.classList.add('today');

            const daySessions = byDate[key] || [];
            if (daySessions.length > 0) {
                const hasDeep = daySessions.some((s) => s.flowDepth === 'deep');
                cell.classList.add(hasDeep ? 'deep' : 'practiced');
            }
            const mins = daySessions.reduce((acc, s) => acc + (s.durationMin || 0), 0);
            cell.title = mins > 0 ? `${key}: ${mins} min` : `${key}: no session logged`;
            grid.appendChild(cell);
        }
    }

    function renderBlockerBreakdown() {
        const container = $('blockerBreakdownList');
        container.innerHTML = '';

        const counts = {};
        state.sessions.forEach((s) => {
            (s.blockers || []).forEach((b) => {
                const k = `${b.label}::${b.principle}`;
                counts[k] = (counts[k] || 0) + 1;
            });
        });

        const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        if (entries.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'empty-state';
            empty.textContent = 'No blockers logged yet. Patterns will surface here after a few sessions.';
            container.appendChild(empty);
            return;
        }

        const maxCount = entries[0][1];
        entries.slice(0, 6).forEach(([k, count]) => {
            const [label, principle] = k.split('::');
            const row = document.createElement('div');
            row.className = 'blocker-row';

            const nameEl = document.createElement('span');
            nameEl.textContent = label;

            const track = document.createElement('div');
            track.className = 'blocker-track';
            const fill = document.createElement('div');
            fill.className = 'blocker-fill';
            fill.style.width = `${Math.round((count / maxCount) * 100)}%`;
            track.appendChild(fill);

            const meta = document.createElement('span');
            meta.className = 'blocker-meta';
            meta.textContent = `${count}× · ${PRINCIPLE_TIPS[principle] || ''}`;

            row.append(nameEl, track, meta);
            container.appendChild(row);
        });
    }

    function renderSessionHistory() {
        const list = $('sessionHistoryList');
        list.innerHTML = '';

        if (state.sessions.length === 0) {
            const empty = document.createElement('p');
            empty.className = 'empty-state';
            empty.textContent = 'Your logged flow sessions will appear here.';
            list.appendChild(empty);
            return;
        }

        const depthLabels = {
            deep: 'Deep Flow',
            partial: 'Partial Flow',
            restless: 'Restless'
        };

        state.sessions.forEach((s) => {
            const card = document.createElement('article');
            card.className = 'history-item';

            const top = document.createElement('div');
            top.className = 'history-item-top';

            const title = document.createElement('div');
            title.className = 'history-item-title';
            title.textContent = s.activity || 'Creative Session';

            const badge = document.createElement('span');
            badge.className = `depth-badge ${s.flowDepth === 'restless' ? 'restless' : ''}`;
            badge.textContent = depthLabels[s.flowDepth] || 'Logged';

            top.append(title, badge);

            const meta = document.createElement('div');
            meta.className = 'history-item-meta';
            const parts = [s.dateKey, `${s.durationMin} min`, s.category];
            if (s.words > 0) parts.push(`${s.words} words`);
            if (s.blockers && s.blockers.length > 0) {
                parts.push(`Blockers: ${s.blockers.map((b) => b.label).join(', ')}`);
            }
            meta.textContent = parts.join(' · ');

            card.append(top, meta);

            if (s.note) {
                const noteEl = document.createElement('p');
                noteEl.className = 'history-item-note';
                noteEl.textContent = s.note;
                card.appendChild(noteEl);
            }

            const actions = document.createElement('div');
            actions.className = 'history-item-actions';

            if (s.canvasText) {
                const viewBtn = document.createElement('button');
                viewBtn.type = 'button';
                viewBtn.className = 'btn-subtle';
                viewBtn.textContent = 'View Draft';
                viewBtn.addEventListener('click', () => {
                    $('draftModalTitle').textContent = s.activity;
                    $('draftModalText').textContent = s.canvasText;
                    $('draftModal').hidden = false;
                });
                actions.appendChild(viewBtn);
            }

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-text';
            delBtn.textContent = 'Delete';
            delBtn.addEventListener('click', () => {
                state.sessions = state.sessions.filter((item) => item.id !== s.id);
                saveState();
                renderPracticeView();
            });
            actions.appendChild(delBtn);

            card.appendChild(actions);
            list.appendChild(card);
        });
    }

    // -------------------------------------------------------------------------
    // EXPORT / IMPORT & DRAFTS
    // -------------------------------------------------------------------------
    function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }

    function copyText(text, btnEl, defaultLabel) {
        if (!text) return;
        navigator.clipboard?.writeText(text).then(() => {
            btnEl.textContent = 'Copied';
            setTimeout(() => { btnEl.textContent = defaultLabel; }, 1600);
        }).catch(() => {});
    }

    // -------------------------------------------------------------------------
    // BIND EVENTS
    // -------------------------------------------------------------------------
    function bindEvents() {
        // Tabs
        document.querySelectorAll('#navTabs .nav-tab').forEach((btn) => {
            btn.addEventListener('click', () => switchTab(btn.dataset.tab));
        });

        // Step 01
        $('activityInput').addEventListener('input', () => {
            state.draftPrepare.activity = $('activityInput').value;
            saveState();
            updateReadiness();
        });

        document.querySelectorAll('#categoryPills .pill-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#categoryPills .pill-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.draftPrepare.category = btn.dataset.category;
                saveState();
            });
        });

        $('enjoymentSlider').addEventListener('input', updateFlowChannelUI);
        $('challengeSlider').addEventListener('input', updateFlowChannelUI);

        // Steps 02-04 checkboxes
        ['chkPhone', 'chkTabs', 'chkNotifs', 'chkResearchReady', 'chkSoloSpace'].forEach((id) => {
            $(id).addEventListener('change', updateReadiness);
        });

        // Step 03 Prep buffer
        $('prepTimerBtn').addEventListener('click', togglePrepTimer);
        $('prepNotes').addEventListener('input', () => {
            state.draftPrepare.prepNotes = $('prepNotes').value;
            saveState();
        });

        // Step 04 Soundscape
        document.querySelectorAll('#soundPills .pill-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#soundPills .pill-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.draftPrepare.soundType = btn.dataset.sound;
                saveState();
                if (isPreviewPlaying) {
                    if (state.draftPrepare.soundType === 'silence') {
                        stopAmbientAudio();
                        isPreviewPlaying = false;
                        $('soundPreviewBtn').textContent = 'Preview Sound';
                    } else {
                        startAmbientAudio(state.draftPrepare.soundType, state.draftPrepare.ambientVolume);
                    }
                }
            });
        });

        $('ambientVolume').addEventListener('input', () => {
            const vol = Number($('ambientVolume').value);
            state.draftPrepare.ambientVolume = vol;
            $('ambientVolumeLabel').textContent = `${Math.round(vol * 100)}%`;
            saveState();
            updateAmbientVolume(vol);
        });

        $('soundPreviewBtn').addEventListener('click', () => {
            if (isPreviewPlaying) {
                stopAmbientAudio();
                isPreviewPlaying = false;
                $('soundPreviewBtn').textContent = 'Preview Sound';
                return;
            }
            if (state.draftPrepare.soundType === 'silence') {
                state.draftPrepare.soundType = 'brown';
                document.querySelectorAll('#soundPills .pill-btn').forEach((b) => {
                    b.classList.toggle('active', b.dataset.sound === 'brown');
                });
                saveState();
            }
            const ok = startAmbientAudio(state.draftPrepare.soundType, state.draftPrepare.ambientVolume);
            if (ok) {
                isPreviewPlaying = true;
                $('soundPreviewBtn').textContent = 'Stop Preview';
            }
        });

        // Step 05 Let Go
        document.querySelectorAll('#expectationChips .chip-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                $('expectationInput').value = btn.dataset.expectation;
                $('expectationInput').focus();
            });
        });
        $('releaseBtn').addEventListener('click', triggerLetGo);

        // Step 06 Limit & Launch
        document.querySelectorAll('#durationPills .pill-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const mins = Number(btn.dataset.minutes);
                $('customMinutes').value = String(mins);
                document.querySelectorAll('#durationPills .pill-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.draftPrepare.durationMin = mins;
                saveState();
                updateReadiness();
            });
        });

        $('customMinutes').addEventListener('input', () => {
            const mins = Number($('customMinutes').value);
            document.querySelectorAll('#durationPills .pill-btn').forEach((b) => {
                b.classList.toggle('active', Number(b.dataset.minutes) === mins);
            });
            state.draftPrepare.durationMin = mins;
            saveState();
            updateReadiness();
        });

        document.querySelectorAll('#modePills .pill-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('#modePills .pill-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                state.draftPrepare.mode = btn.dataset.mode;
                saveState();
            });
        });

        $('timeBlindToggle').addEventListener('change', () => {
            state.draftPrepare.timeBlind = $('timeBlindToggle').checked;
            saveState();
        });

        $('enterFlowBtn').addEventListener('click', enterFlowChamber);
        $('resetPrepareBtn').addEventListener('click', resetPrepareForm);

        // Flow Chamber Controls
        $('breathingRingWrap').addEventListener('click', peekRemainingTime);
        $('chamberPrepPeekBtn').addEventListener('click', () => {
            $('chamberPrepDrawer').hidden = !$('chamberPrepDrawer').hidden;
        });
        $('chamberPrepClose').addEventListener('click', () => {
            $('chamberPrepDrawer').hidden = true;
        });
        $('chamberSoundBtn').addEventListener('click', toggleChamberSound);
        $('chamberThemeBtn').addEventListener('click', toggleChamberTheme);
        $('chamberFullscreenBtn').addEventListener('click', toggleFullscreen);
        $('chamberPauseBtn').addEventListener('click', togglePauseChamber);
        $('chamberEndBtn').addEventListener('click', () => completeFlowChamber(false));

        // Flow Canvas Controls
        $('flowCanvasText').addEventListener('input', handleCanvasInput);
        $('flowCanvasText').addEventListener('keydown', handleCanvasKeydown);
        $('momentumWhisperToggle').addEventListener('change', () => {
            if (!$('momentumWhisperToggle').checked) {
                $('canvasWhisper').hidden = true;
            } else {
                resetMomentumIdleWatcher();
            }
        });
        $('veilToggle').addEventListener('change', () => {
            $('canvasVeilOverlay').hidden = !$('veilToggle').checked;
        });

        // Debrief Modal
        document.querySelectorAll('#flowDepthPills .pill-btn').forEach((btn) => {
            btn.addEventListener('click', () => selectSinglePill('#flowDepthPills', btn.dataset.depth));
        });
        document.querySelectorAll('#timeLossPills .pill-btn').forEach((btn) => {
            btn.addEventListener('click', () => selectSinglePill('#timeLossPills', btn.dataset.timeloss));
        });
        document.querySelectorAll('#blockerTags .chip-btn').forEach((btn) => {
            btn.addEventListener('click', () => btn.classList.toggle('active'));
        });

        $('copyDraftBtn').addEventListener('click', () => {
            if (pendingSessionDraft?.canvasText) {
                copyText(pendingSessionDraft.canvasText, $('copyDraftBtn'), 'Copy Canvas Text');
            }
        });

        $('downloadDraftBtn').addEventListener('click', () => {
            if (!pendingSessionDraft?.canvasText) return;
            const slug = (pendingSessionDraft.activity || 'flow-draft')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '') || 'flow-draft';
            const md = `# ${pendingSessionDraft.activity}\n\n_Date: ${pendingSessionDraft.dateKey} · ${pendingSessionDraft.durationMin} min · ${pendingSessionDraft.words} words_\n\n${pendingSessionDraft.canvasText}\n`;
            downloadTextFile(`${pendingSessionDraft.dateKey}-${slug}.md`, md, 'text/markdown;charset=utf-8');
        });

        $('saveSessionBtn').addEventListener('click', saveDebriefSession);
        $('discardDebriefBtn').addEventListener('click', () => {
            pendingSessionDraft = null;
            $('debriefView').hidden = true;
        });

        // Practice Tab
        $('saveDailyTimeBtn').addEventListener('click', () => {
            state.dailyFlowTime = $('dailyFlowTime').value || '08:30';
            saveState();
            renderPracticeView();
        });

        $('exportJsonBtn').addEventListener('click', () => {
            const payload = JSON.stringify({
                exportedAt: new Date().toISOString(),
                dailyFlowTime: state.dailyFlowTime,
                sessions: state.sessions
            }, null, 2);
            downloadTextFile(`flow-practice-${localDateKey()}.json`, payload, 'application/json');
        });

        $('importJsonBtn').addEventListener('click', () => $('importJsonInput').click());
        $('importJsonInput').addEventListener('change', (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const data = JSON.parse(String(reader.result || '{}'));
                    if (Array.isArray(data.sessions)) {
                        const existingIds = new Set(state.sessions.map((s) => s.id));
                        const merged = [...state.sessions];
                        data.sessions.forEach((s) => {
                            if (s && s.id && !existingIds.has(s.id)) merged.push(s);
                        });
                        merged.sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''));
                        state.sessions = merged;
                        if (data.dailyFlowTime) state.dailyFlowTime = data.dailyFlowTime;
                        saveState();
                        renderPracticeView();
                    }
                } catch {
                    // ignore malformed JSON
                }
            };
            reader.readAsText(file);
            e.target.value = '';
        });

        // Draft Modal
        $('draftModalCloseBtn').addEventListener('click', () => {
            $('draftModal').hidden = true;
        });
        $('draftModal').addEventListener('click', (e) => {
            if (e.target === $('draftModal')) $('draftModal').hidden = true;
        });
        $('draftModalCopyBtn').addEventListener('click', () => {
            copyText($('draftModalText').textContent, $('draftModalCopyBtn'), 'Copy Text');
        });
    }

    // -------------------------------------------------------------------------
    // INIT
    // -------------------------------------------------------------------------
    syncPrepareFromState();
    updateFlowChannelUI();
    updateReadiness();
    updateDailyWindowHeader();
    bindEvents();
})();
