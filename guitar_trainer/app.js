document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'guitar_studio_state_v1';

    // ---------- Helper: Local Date Key (YYYY-MM-DD) ----------
    const getDateKey = (date = new Date()) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };

    const escapeHtml = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    };

    // ---------- Reference Data ----------
    const exercises = [
        { title: "Spider Walk", category: "Warm-Up", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+spider+walk+exercise" },
        { title: "3-Note Per String Scales", category: "Warm-Up", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+3+note+per+string+scales+exercise" },
        { title: "Minor Pentatonic Scale", category: "Scales", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+minor+pentatonic+scale+exercise" },
        { title: "Open Major Scales", category: "Scales", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+open+major+scales+exercise" },
        { title: "Melodic Patterns", category: "Soloing", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+melodic+patterns+soloing+exercise" },
        { title: "2-Note Per String Alternate Picking", category: "Warm-Up", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+2+note+per+string+alternate+picking" },
        { title: "Legato Control", category: "Warm-Up", type: "exercise", yt: "https://www.youtube.com/results?search_query=guitar+legato+control+exercise" }
    ];

    const concepts = [
        { title: "Metronome Practice", category: "Rhythm", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+metronome+practice+routine" },
        { title: "Map Out the Fretboard", category: "Fretboard", type: "concept", yt: "https://www.youtube.com/results?search_query=how+to+map+out+the+guitar+fretboard" },
        { title: "The CAGED System", category: "Chords", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+CAGED+system+explained" },
        { title: "Sing What You Play", category: "Soloing", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+sing+what+you+play+improvisation" },
        { title: "Mixing Major & Minor Pentatonic", category: "Soloing", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+mixing+major+and+minor+pentatonic" },
        { title: "Harmonizing Scales", category: "Theory", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+harmonizing+scales+theory" },
        { title: "Basic Music Theory (Triads & 7ths)", category: "Theory", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+basic+music+theory+triads+7ths" },
        { title: "Learn the Whole Song", category: "Repertoire", type: "concept", yt: "https://www.youtube.com/results?search_query=how+to+learn+full+songs+on+guitar" },
        { title: "Learn Kid Songs", category: "Repertoire", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+easy+kid+songs+fingerstyle" },
        { title: "Gear Philosophy", category: "Repertoire", type: "concept", yt: "https://www.youtube.com/results?search_query=does+guitar+gear+matter" },
        { title: "End With Improvisation", category: "Soloing", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+improvisation+practice" },
        { title: "The 4-Block Practice Habit", category: "Mindset", type: "concept", yt: "https://www.youtube.com/results?search_query=guitar+practice+routine+blocks" }
    ];

    const boundaryChallenges = [
        "Bump the metronome +4 BPM above your clean speed for 60 seconds, accept the mess, then drop back down and feel how much easier it feels.",
        "Play your ugly spot once with your eyes closed so your fingers trust muscle memory instead of staring at the fretboard.",
        "Loop just the 2-bar transition 5 times in a row without stopping—if you miss a note, stay in rhythm and keep the right hand moving.",
        "Sing or hum the melody (or bass note) out loud while playing the part to lock your ear to your hands.",
        "Connect your tricky section directly into the next 4 bars of the song without pausing between parts.",
        "Record a quick 30-second voice memo on your phone, listen back once, and name the single smallest thing to tighten up tomorrow.",
        "Spend the last 2 minutes improvising freely using only 3 notes over the song's home chord—focus on rhythm and space, not speed.",
        "Play the passage at half speed (very slow) with zero buzz and exaggerated dynamics—soft on verse, bold on chorus."
    ];

    const bottleneckGuides = {
        chords: {
            title: "Unblocking Clunky Chord Changes",
            warmup: "1-minute silent chord-shape hover: switch between the two problem chords slowly without strumming, landing all fingers simultaneously.",
            advice: "Don't practice the whole progression yet. Isolate the exact two-chord switch and do 10 clean, relaxed transitions at a painfully slow click before speeding up.",
            libraryTab: "scales",
            links: [
                { label: "Open CAGED & Fretboard", tab: "scales" },
                { label: "Triads on Guitar (#36)", url: "https://www.youtube.com/results?search_query=Music+Theory+Made+Simple+%2336%3A+Triads+on+the+Guitar" }
            ]
        },
        rhythm: {
            title: "Tightening Up Your Timing & Groove",
            warmup: "Set the metronome to 60 BPM and mute all strings with your left hand. Just strum clean down-up grooves for 90 seconds until you lock into the click.",
            advice: "Never stop your strumming hand when your fretting hand misses a chord. Great timing with a slightly muted note sounds 10x better than perfect chords with hesitant pauses.",
            libraryTab: "warmup",
            links: [
                { label: "Metronome Concept", tab: "warmup" },
                { label: "Watch Metronome Tips", url: "https://www.youtube.com/results?search_query=guitar+metronome+practice+routine" }
            ]
        },
        dexterity: {
            title: "Fixing Finger Stretch & String Buzz",
            warmup: "90 seconds of slow Spider Walk on frets 5–8 (narrower frets first), keeping your thumb low behind the neck and fingertips arched.",
            advice: "Buzzing usually means your finger is too far back from the fret wire, not that you aren't pressing hard enough. Slide right up behind the metal fret and lighten your grip.",
            libraryTab: "warmup",
            links: [
                { label: "Spider Walk & Stretch Drills", tab: "warmup" },
                { label: "Legato Control", tab: "warmup" }
            ]
        },
        picking: {
            title: "Unlocking a Stiff Picking Hand",
            warmup: "90 seconds of 2-Note Per String Alternate Picking on adjacent strings to force loose wrist motion instead of whole-arm tension.",
            advice: "Relax your shoulder and hold the pick lightly enough that someone could pull it from your fingers. Small, economical wrist strokes beat big arm swings every time.",
            libraryTab: "warmup",
            links: [
                { label: "2-Note Per String Picking", tab: "warmup" },
                { label: "Watch Wrist Picking Drill", url: "https://www.youtube.com/results?search_query=guitar+2+note+per+string+alternate+picking" }
            ]
        },
        soloing: {
            title: "Breaking Out of Scale Boxes",
            warmup: "Play one pentatonic shape on a single string up and down the neck for 2 minutes instead of crossing all 6 strings in one box.",
            advice: "Limit yourself to just 4 notes and invent 5 different rhythms with them. Sing a short phrase first, then hunt for those exact notes on the fretboard.",
            libraryTab: "soloing",
            links: [
                { label: "Soloing & Phrasing Tab", tab: "soloing" },
                { label: "Pentatonic Scales (#14)", url: "https://www.youtube.com/results?search_query=Music+Theory+Made+Simple+%2314%3A+%22The%22+Pentatonic+ScaleS" }
            ]
        },
        theory: {
            title: "Understanding Why These Chords Fit",
            warmup: "Find the root note of each chord in your song on the low E or A string and notice the fret distance between them.",
            advice: "Most songs borrow from just 3–4 chords built off a single major or minor scale. Look up Harmonizing Scales to instantly see why those chords belong together.",
            libraryTab: "theory",
            links: [
                { label: "Theory & Chords Tab", tab: "theory" },
                { label: "Diatonic Triads (#39)", url: "https://www.youtube.com/results?search_query=Music+Theory+Made+Simple+%2339%3A+Diatonic+Triads+in+a+Major+Key" },
                { label: "Harmonized Scale (#42)", url: "https://www.youtube.com/results?search_query=Music+Theory+Made+Simple+%2342%3A+The+Harmonized+Scale%3A+Triads" }
            ]
        },
        repertoire: {
            title: "Getting Past Just the Intro Riff",
            warmup: "Play the chorus or bridge first today—before you allow yourself to play the fun intro riff you already know.",
            advice: "Spend 3 minutes mapping the song's simple structure (Verse -> Chorus -> Bridge) and play through the whole arrangement slowly with simplified single-strum chords.",
            libraryTab: "repertoire",
            links: [
                { label: "Learn the Whole Song", tab: "repertoire" },
                { label: "Learn Simple Melodies", tab: "repertoire" }
            ]
        }
    };

    // ---------- Persistent State ----------
    const defaultState = {
        practiceDays: [],
        focusedSongId: 'starter-1',
        songs: [
            {
                id: 'starter-1',
                title: 'Starter Song (Click edit or add yours!)',
                uglySpot: 'Smoothly switching chords in the verse without pausing',
                currentBpm: 68,
                targetBpm: 92,
                bottleneck: 'chords',
                completed: false,
                wins: [
                    { date: getDateKey(), note: 'Started small—set a clean baseline tempo.' }
                ]
            }
        ]
    };

    const loadState = () => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return structuredClone(defaultState);
            const parsed = JSON.parse(raw);
            return {
                practiceDays: Array.isArray(parsed.practiceDays) ? parsed.practiceDays : [],
                focusedSongId: parsed.focusedSongId || null,
                songs: Array.isArray(parsed.songs) ? parsed.songs : structuredClone(defaultState.songs)
            };
        } catch {
            return structuredClone(defaultState);
        }
    };

    let state = loadState();

    const saveState = () => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // Ignore storage quota errors
        }
    };

    // ---------- Toast ----------
    const toastEl = document.getElementById('toast');
    let toastTimer = null;
    const showToast = (message) => {
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
    };

    // ---------- Daily Momentum & Streak ----------
    const streakCountEl = document.getElementById('streak-count');
    const totalDaysCountEl = document.getElementById('total-days-count');
    const fourteenDayStripEl = document.getElementById('fourteen-day-strip');
    const quickCheckinBtn = document.getElementById('quick-checkin-btn');
    const quickCheckinText = document.getElementById('quick-checkin-text');

    const computeStreak = (daysSet) => {
        let streak = 0;
        const cursor = new Date();
        const todayKey = getDateKey(cursor);

        // If today isn't logged yet, check starting from yesterday so streak isn't broken mid-day
        if (!daysSet.has(todayKey)) {
            cursor.setDate(cursor.getDate() - 1);
        }

        while (daysSet.has(getDateKey(cursor))) {
            streak += 1;
            cursor.setDate(cursor.getDate() - 1);
        }
        return streak;
    };

    const logTodayPracticed = (silent = false) => {
        const today = getDateKey();
        if (!state.practiceDays.includes(today)) {
            state.practiceDays.push(today);
            saveState();
            renderMomentum();
            if (!silent) showToast("Day logged! Showing up is the hardest part.");
            return true;
        }
        return false;
    };

    const renderMomentum = () => {
        const uniqueDays = [...new Set(state.practiceDays)];
        const daysSet = new Set(uniqueDays);
        const todayKey = getDateKey();

        streakCountEl.textContent = computeStreak(daysSet);
        totalDaysCountEl.textContent = uniqueDays.length;

        // 14-day strip
        fourteenDayStripEl.innerHTML = '';
        for (let i = 13; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = getDateKey(d);
            const dot = document.createElement('span');
            dot.className = 'day-dot';
            if (daysSet.has(key)) dot.classList.add('active');
            if (key === todayKey) dot.classList.add('today');
            dot.title = `${key}${daysSet.has(key) ? ' — Practiced' : ''}`;
            fourteenDayStripEl.appendChild(dot);
        }

        if (daysSet.has(todayKey)) {
            quickCheckinBtn.classList.add('checked');
            quickCheckinText.textContent = 'Picked Up Today!';
        } else {
            quickCheckinBtn.classList.remove('checked');
            quickCheckinText.textContent = 'I Picked Up the Guitar Today';
        }
    };

    quickCheckinBtn.addEventListener('click', () => {
        const added = logTodayPracticed(false);
        if (!added) {
            showToast("Already checked in for today—keep riding the momentum!");
        }
    });

    // ---------- Top-Level Mode Switcher & Library Tabs ----------
    const modeBtns = document.querySelectorAll('.mode-btn');
    const modeViews = {
        'play-now': document.getElementById('view-play-now'),
        'library': document.getElementById('view-library')
    };

    const switchMode = (mode) => {
        modeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
        Object.entries(modeViews).forEach(([k, el]) => {
            el.classList.toggle('active', k === mode);
        });
    };

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    const switchLibraryTab = (targetId) => {
        tabBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-target') === targetId));
        tabContents.forEach(c => c.classList.toggle('active', c.id === targetId));
    };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchLibraryTab(btn.getAttribute('data-target'));
        });
    });

    // ---------- Spark Countdown Timer ----------
    let selectedMinutes = 5;
    let remainingSeconds = 5 * 60;
    let timerInterval = null;
    let boundaryIndex = Math.floor(Math.random() * boundaryChallenges.length);

    const timerDisplayEl = document.getElementById('timer-display');
    const timerSubtitleEl = document.getElementById('timer-subtitle');
    const timerToggleBtn = document.getElementById('timer-toggle-btn');
    const timerPlus5Btn = document.getElementById('timer-plus5-btn');
    const timerResetBtn = document.getElementById('timer-reset-btn');
    const energyBtns = document.querySelectorAll('.energy-btn');
    const microPlanListEl = document.getElementById('micro-plan-list');
    const rerollBoundaryBtn = document.getElementById('reroll-boundary-btn');

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const updateTimerUI = () => {
        timerDisplayEl.textContent = formatTime(remainingSeconds);
    };

    const playGentleChime = () => {
        try {
            const ctx = ensureAudioContext();
            const now = ctx.currentTime;
            [523.25, 659.25, 783.99].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.12);
                gain.gain.setValueAtTime(0.001, now + idx * 0.12);
                gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.12 + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.6);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.12);
                osc.stop(now + idx * 0.12 + 0.65);
            });
        } catch {
            // Audio unavailable
        }
    };

    const stopTimer = () => {
        clearInterval(timerInterval);
        timerInterval = null;
        timerToggleBtn.classList.remove('running');
        timerToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
    };

    timerToggleBtn.addEventListener('click', () => {
        if (timerInterval) {
            stopTimer();
            return;
        }
        if (remainingSeconds <= 0) {
            remainingSeconds = selectedMinutes * 60;
        }
        // Automatically ensure AudioContext unlocks on user gesture
        ensureAudioContext();
        timerToggleBtn.classList.add('running');
        timerToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
        timerSubtitleEl.textContent = 'Hands on strings. Ignore perfection—aim for 1% cleaner.';

        timerInterval = setInterval(() => {
            remainingSeconds -= 1;
            updateTimerUI();
            if (remainingSeconds <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                timerToggleBtn.classList.remove('running');
                timerToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Again';
                timerSubtitleEl.textContent = 'Session complete! Log a 1% win or tap +5m Flow to keep going.';
                playGentleChime();
                logTodayPracticed(true);
                showToast("Spark session complete! Today's practice is logged.");
            }
        }, 1000);
    });

    timerPlus5Btn.addEventListener('click', () => {
        remainingSeconds += 5 * 60;
        updateTimerUI();
        showToast("+5 minutes added—ride the momentum!");
    });

    timerResetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        remainingSeconds = selectedMinutes * 60;
        updateTimerUI();
        timerToggleBtn.classList.remove('running');
        timerToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Playing';
        timerSubtitleEl.textContent = selectedMinutes === 5
            ? 'Low energy? Just 5 minutes of hands on strings counts.'
            : `${selectedMinutes}-minute focused block—start slow, end with an edge.`;
    });

    energyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            energyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedMinutes = parseInt(btn.dataset.minutes, 10);
            clearInterval(timerInterval);
            timerInterval = null;
            remainingSeconds = selectedMinutes * 60;
            updateTimerUI();
            timerToggleBtn.classList.remove('running');
            timerToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Playing';
            timerSubtitleEl.textContent = selectedMinutes === 5
                ? 'Low energy? Just 5 minutes of hands on strings counts.'
                : `${selectedMinutes}-minute focused block—start slow, end with an edge.`;
            renderMicroPlan();
        });
    });

    rerollBoundaryBtn.addEventListener('click', () => {
        boundaryIndex = (boundaryIndex + 1) % boundaryChallenges.length;
        renderMicroPlan();
    });

    const getFocusedSong = () => {
        const activeSongs = state.songs.filter(s => !s.completed);
        if (!activeSongs.length) return null;
        return activeSongs.find(s => s.id === state.focusedSongId) || activeSongs[0];
    };

    const renderMicroPlan = () => {
        const song = getFocusedSong();
        const splits = selectedMinutes === 5
            ? { warm: '1 min', core: '2 min', edge: '2 min' }
            : selectedMinutes === 15
                ? { warm: '3 min', core: '7 min', edge: '5 min' }
                : { warm: '5 min', core: '15 min', edge: '10 min' };

        const guide = song && bottleneckGuides[song.bottleneck]
            ? bottleneckGuides[song.bottleneck]
            : bottleneckGuides.chords;

        const songTitle = song ? escapeHtml(song.title) : 'Add a real song on the right';
        const uglySpot = song ? escapeHtml(song.uglySpot) : 'Pick one riff or chord switch that feels awkward right now';
        const bpmText = song ? `at ${song.currentBpm} BPM` : 'slowly with the click';
        const challenge = boundaryChallenges[boundaryIndex];

        microPlanListEl.innerHTML = `
            <li class="micro-step">
                <div class="micro-step-meta">
                    <span>1. Targeted Warm-Up</span>
                    <span>${splits.warm}</span>
                </div>
                <p>${escapeHtml(guide.warmup)}</p>
            </li>
            <li class="micro-step song-step">
                <div class="micro-step-meta">
                    <span>2. Make It 1% Better &bull; ${songTitle}</span>
                    <span>${splits.core}</span>
                </div>
                <p>Clean reps ${bpmText}: <strong>${uglySpot}</strong></p>
            </li>
            <li class="micro-step edge-step">
                <div class="micro-step-meta">
                    <span>3. Push One Boundary</span>
                    <span>${splits.edge}</span>
                </div>
                <p>${escapeHtml(challenge)}</p>
            </li>
        `;
    };

    // ---------- Web Audio Metronome ----------
    let audioCtx = null;
    let isMetroPlaying = false;
    let bpm = 72;
    let beatsPerBar = 4;
    let currentBeat = 0;
    let nextNoteTime = 0;
    let schedulerId = null;

    const bpmValueEl = document.getElementById('bpm-value');
    const bpmSliderEl = document.getElementById('bpm-slider');
    const metroToggleBtn = document.getElementById('metro-toggle-btn');
    const beatDotsEl = document.getElementById('beat-dots');
    const sigBtns = document.querySelectorAll('.sig-btn');
    const nudgeBtns = document.querySelectorAll('.nudge-btn');
    const tapTempoBtn = document.getElementById('tap-tempo-btn');
    const syncBpmBtn = document.getElementById('sync-bpm-btn');
    const nailedBpmBtn = document.getElementById('nailed-bpm-btn');

    const ensureAudioContext = () => {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    };

    const renderBeatDots = () => {
        beatDotsEl.innerHTML = '';
        for (let i = 0; i < beatsPerBar; i++) {
            const dot = document.createElement('span');
            dot.className = 'beat-dot';
            beatDotsEl.appendChild(dot);
        }
    };

    const setBpm = (newBpm) => {
        bpm = Math.max(40, Math.min(200, Math.round(newBpm)));
        bpmValueEl.textContent = bpm;
        bpmSliderEl.value = bpm;
    };

    const scheduleClick = (beatIndex, time) => {
        const ctx = ensureAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const isAccent = beatIndex === 0;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(isAccent ? 1200 : 800, time);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.exponentialRampToValueAtTime(isAccent ? 0.35 : 0.18, time + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + 0.05);

        // Visual flash timed to audio
        const delayMs = Math.max(0, (time - ctx.currentTime) * 1000);
        setTimeout(() => {
            if (!isMetroPlaying) return;
            const dots = beatDotsEl.querySelectorAll('.beat-dot');
            dots.forEach((d, i) => {
                d.classList.toggle('lit', i === beatIndex);
                d.classList.toggle('accent-beat', i === beatIndex && beatIndex === 0);
            });
        }, delayMs);
    };

    const metroScheduler = () => {
        const ctx = ensureAudioContext();
        while (nextNoteTime < ctx.currentTime + 0.1) {
            scheduleClick(currentBeat, nextNoteTime);
            const secondsPerBeat = 60.0 / bpm;
            nextNoteTime += secondsPerBeat;
            currentBeat = (currentBeat + 1) % beatsPerBar;
        }
    };

    const startMetronome = () => {
        const ctx = ensureAudioContext();
        isMetroPlaying = true;
        currentBeat = 0;
        nextNoteTime = ctx.currentTime + 0.05;
        schedulerId = setInterval(metroScheduler, 25);
        metroToggleBtn.classList.add('running');
        metroToggleBtn.innerHTML = '<i class="fa-solid fa-stop"></i> Stop Click';
    };

    const stopMetronome = () => {
        isMetroPlaying = false;
        clearInterval(schedulerId);
        schedulerId = null;
        metroToggleBtn.classList.remove('running');
        metroToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Click';
        beatDotsEl.querySelectorAll('.beat-dot').forEach(d => d.classList.remove('lit', 'accent-beat'));
    };

    metroToggleBtn.addEventListener('click', () => {
        if (isMetroPlaying) stopMetronome();
        else startMetronome();
    });

    bpmSliderEl.addEventListener('input', (e) => setBpm(e.target.value));

    nudgeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setBpm(bpm + parseInt(btn.dataset.delta, 10));
        });
    });

    sigBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sigBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            beatsPerBar = parseInt(btn.dataset.beats, 10);
            currentBeat = 0;
            renderBeatDots();
        });
    });

    // Tap Tempo
    let tapTimes = [];
    tapTempoBtn.addEventListener('click', () => {
        const now = performance.now();
        if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2000) {
            tapTimes = [];
        }
        tapTimes.push(now);
        if (tapTimes.length > 5) tapTimes.shift();
        if (tapTimes.length >= 2) {
            const intervals = [];
            for (let i = 1; i < tapTimes.length; i++) {
                intervals.push(tapTimes[i] - tapTimes[i - 1]);
            }
            const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            setBpm(60000 / avgMs);
        }
    });

    syncBpmBtn.addEventListener('click', () => {
        const song = getFocusedSong();
        if (!song) {
            showToast("Add an active song first to sync its BPM.");
            return;
        }
        setBpm(song.currentBpm);
        showToast(`Synced metronome to "${song.title}" (${song.currentBpm} BPM).`);
    });

    nailedBpmBtn.addEventListener('click', () => {
        const song = getFocusedSong();
        if (!song) {
            showToast("Add an active song first to track BPM milestones.");
            return;
        }
        const savedBpm = bpm;
        song.currentBpm = Math.max(song.currentBpm, savedBpm);
        song.wins = song.wins || [];
        song.wins.unshift({
            date: getDateKey(),
            note: `Nailed cleanly at ${savedBpm} BPM! Pushing next edge to ${Math.min(200, savedBpm + 2)} BPM.`
        });
        setBpm(savedBpm + 2);
        logTodayPracticed(true);
        saveState();
        renderWorkbench();
        renderMicroPlan();
        showToast(`Saved ${savedBpm} BPM on "${song.title}" and nudged click to ${bpm} BPM!`);
    });

    // ---------- Active Song Workbench ----------
    const openAddSongBtn = document.getElementById('open-add-song-btn');
    const cancelAddSongBtn = document.getElementById('cancel-add-song-btn');
    const addSongForm = document.getElementById('add-song-form');
    const songTitleInput = document.getElementById('song-title-input');
    const songUglyInput = document.getElementById('song-ugly-input');
    const songCurrentBpmInput = document.getElementById('song-current-bpm');
    const songTargetBpmInput = document.getElementById('song-target-bpm');
    const songBottleneckInput = document.getElementById('song-bottleneck');
    const activeSongsListEl = document.getElementById('active-songs-list');
    const completedSectionEl = document.getElementById('completed-songs-section');
    const completedSongsListEl = document.getElementById('completed-songs-list');
    const winLogBoxEl = document.getElementById('win-log-box');
    const focusedSongLabelEl = document.getElementById('focused-song-label');
    const winLogForm = document.getElementById('win-log-form');
    const winNoteInput = document.getElementById('win-note-input');
    const recentWinsListEl = document.getElementById('recent-wins-list');

    let editingSongId = null;

    openAddSongBtn.addEventListener('click', () => {
        editingSongId = null;
        addSongForm.reset();
        songCurrentBpmInput.value = bpm;
        songTargetBpmInput.value = Math.min(200, bpm + 25);
        addSongForm.classList.remove('hidden');
        songTitleInput.focus();
    });

    cancelAddSongBtn.addEventListener('click', () => {
        editingSongId = null;
        addSongForm.classList.add('hidden');
    });

    addSongForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = songTitleInput.value.trim();
        const uglySpot = songUglyInput.value.trim();
        const currentBpm = Math.max(40, Math.min(200, parseInt(songCurrentBpmInput.value, 10) || 65));
        const targetBpm = Math.max(currentBpm, Math.min(220, parseInt(songTargetBpmInput.value, 10) || currentBpm + 20));
        const bottleneck = songBottleneckInput.value;

        if (!title || !uglySpot) return;

        if (editingSongId) {
            const existing = state.songs.find(s => s.id === editingSongId);
            if (existing) {
                existing.title = title;
                existing.uglySpot = uglySpot;
                existing.currentBpm = currentBpm;
                existing.targetBpm = targetBpm;
                existing.bottleneck = bottleneck;
                state.focusedSongId = existing.id;
            }
            editingSongId = null;
            showToast(`Updated "${title}".`);
        } else {
            const newSong = {
                id: 'song-' + Date.now(),
                title,
                uglySpot,
                currentBpm,
                targetBpm,
                bottleneck,
                completed: false,
                wins: [{ date: getDateKey(), note: `Started working on "${title}" at ${currentBpm} BPM.` }]
            };
            state.songs.unshift(newSong);
            state.focusedSongId = newSong.id;
            setBpm(currentBpm);
            showToast(`Added "${title}" to your workbench!`);
        }

        addSongForm.classList.add('hidden');
        addSongForm.reset();
        saveState();
        renderWorkbench();
        renderMicroPlan();
    });

    winLogForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const song = getFocusedSong();
        const note = winNoteInput.value.trim();
        if (!song || !note) return;

        song.wins = song.wins || [];
        song.wins.unshift({ date: getDateKey(), note });
        winNoteInput.value = '';
        logTodayPracticed(true);
        saveState();
        renderWorkbench();
        showToast("1% win logged! Progress compounds.");
    });

    const renderWorkbench = () => {
        const activeSongs = state.songs.filter(s => !s.completed);
        const completedSongs = state.songs.filter(s => s.completed);
        const focused = getFocusedSong();

        if (focused && state.focusedSongId !== focused.id) {
            state.focusedSongId = focused.id;
            saveState();
        }

        if (!activeSongs.length) {
            activeSongsListEl.innerHTML = `
                <div class="song-card">
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">
                        No active songs yet. Tap <strong>+ Add Song</strong> above and pick one real song or riff you want to wrestle with this week.
                    </p>
                </div>
            `;
            winLogBoxEl.classList.add('hidden');
        } else {
            winLogBoxEl.classList.remove('hidden');
            activeSongsListEl.innerHTML = activeSongs.map(song => {
                const isFocused = focused && song.id === focused.id;
                const pct = Math.max(8, Math.min(100, Math.round((song.currentBpm / song.targetBpm) * 100)));
                return `
                    <div class="song-card ${isFocused ? 'focused' : ''}" data-song-id="${song.id}">
                        <div class="song-card-top">
                            <div class="song-title-wrap">
                                <span class="song-title">${escapeHtml(song.title)}</span>
                                ${isFocused ? '<span class="focus-pill">In Focus</span>' : ''}
                            </div>
                            <div class="song-actions">
                                <button type="button" class="icon-btn edit-song-btn" data-id="${song.id}" title="Edit song &amp; ugly spot">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                                <button type="button" class="icon-btn complete-btn" data-id="${song.id}" title="Mark as playable whole song!">
                                    <i class="fa-solid fa-check"></i>
                                </button>
                                <button type="button" class="icon-btn delete-btn" data-id="${song.id}" title="Remove song">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                        <div class="ugly-spot-row">
                            <strong>Ugly spot:</strong> ${escapeHtml(song.uglySpot)}
                        </div>
                        <div class="song-progress-row">
                            <span>Clean: ${song.currentBpm} BPM</span>
                            <span>Target: ${song.targetBpm} BPM (${pct}%)</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width: ${pct}%"></div>
                        </div>
                    </div>
                `;
            }).join('');

            // Bind card interactions
            activeSongsListEl.querySelectorAll('.song-card[data-song-id]').forEach(card => {
                card.addEventListener('click', (e) => {
                    if (e.target.closest('button')) return;
                    state.focusedSongId = card.dataset.songId;
                    const chosen = getFocusedSong();
                    if (chosen) setBpm(chosen.currentBpm);
                    saveState();
                    renderWorkbench();
                    renderMicroPlan();
                });
            });

            activeSongsListEl.querySelectorAll('.edit-song-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const song = state.songs.find(s => s.id === btn.dataset.id);
                    if (!song) return;
                    editingSongId = song.id;
                    songTitleInput.value = song.title;
                    songUglyInput.value = song.uglySpot;
                    songCurrentBpmInput.value = song.currentBpm;
                    songTargetBpmInput.value = song.targetBpm;
                    songBottleneckInput.value = song.bottleneck || 'chords';
                    addSongForm.classList.remove('hidden');
                    songTitleInput.focus();
                });
            });

            activeSongsListEl.querySelectorAll('.complete-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const song = state.songs.find(s => s.id === btn.dataset.id);
                    if (!song) return;
                    song.completed = true;
                    logTodayPracticed(true);
                    saveState();
                    renderWorkbench();
                    renderMicroPlan();
                    showToast(`Awesome! "${song.title}" moved to Playable Whole Songs!`);
                });
            });

            activeSongsListEl.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.songs = state.songs.filter(s => s.id !== btn.dataset.id);
                    saveState();
                    renderWorkbench();
                    renderMicroPlan();
                });
            });
        }

        // Focused song win log
        if (focused) {
            focusedSongLabelEl.textContent = focused.title;
            const wins = (focused.wins || []).slice(0, 4);
            recentWinsListEl.innerHTML = wins.map(w => `
                <div class="win-entry">
                    <span>${escapeHtml(w.note)}</span>
                    <span class="win-date">${escapeHtml(w.date)}</span>
                </div>
            `).join('');
        }

        // Completed shelf
        if (completedSongs.length) {
            completedSectionEl.classList.remove('hidden');
            completedSongsListEl.innerHTML = completedSongs.map(song => `
                <span class="completed-pill">
                    <i class="fa-solid fa-music"></i> ${escapeHtml(song.title)}
                    <button type="button" class="reopen-song-btn" data-id="${song.id}" title="Move back to active workbench">&circlearrowleft;</button>
                </span>
            `).join('');

            completedSongsListEl.querySelectorAll('.reopen-song-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const song = state.songs.find(s => s.id === btn.dataset.id);
                    if (!song) return;
                    song.completed = false;
                    state.focusedSongId = song.id;
                    saveState();
                    renderWorkbench();
                    renderMicroPlan();
                });
            });
        } else {
            completedSectionEl.classList.add('hidden');
        }
    };

    // ---------- Just-in-Time Helper ("I'm Stuck On...") ----------
    const stuckChips = document.querySelectorAll('.stuck-chip');
    const stuckRecEl = document.getElementById('stuck-recommendation');

    stuckChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const key = chip.dataset.stuck;
            const guide = bottleneckGuides[key];
            if (!guide) return;

            stuckChips.forEach(c => c.classList.toggle('active', c === chip));
            stuckRecEl.classList.remove('hidden');

            const linksHtml = guide.links.map(link => {
                if (link.tab) {
                    return `<button type="button" class="stuck-link-btn jump-tab-btn" data-tab="${link.tab}"><i class="fa-solid fa-book-open"></i> ${escapeHtml(link.label)}</button>`;
                }
                return `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="stuck-link-btn"><i class="fa-brands fa-youtube" style="color: var(--red-yt);"></i> ${escapeHtml(link.label)}</a>`;
            }).join('');

            stuckRecEl.innerHTML = `
                <h3>${escapeHtml(guide.title)}</h3>
                <p><strong>Right now on the guitar:</strong> ${escapeHtml(guide.advice)}</p>
                <div class="stuck-links">${linksHtml}</div>
            `;

            stuckRecEl.querySelectorAll('.jump-tab-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    switchMode('library');
                    switchLibraryTab(btn.dataset.tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            });
        });
    });

    // ---------- Music Theory Live Search Filter ----------
    const theorySearchInput = document.getElementById('theory-search-input');
    const theoryItems = document.querySelectorAll('#theory-list .theory-item');

    if (theorySearchInput) {
        theorySearchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            theoryItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(q) ? '' : 'none';
            });
        });
    }

    // ---------- Classic Random Routine Modal ----------
    const modal = document.getElementById('routine-modal');
    const closeBtn = document.querySelector('.close-btn');
    const generateBtn = document.getElementById('generate-btn');
    const regenerateBtn = document.getElementById('regenerate-btn');
    const routineOutput = document.getElementById('routine-output');

    const shuffleArray = (arr) => {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    };

    const practiceConcepts = concepts.filter(
        c => c.title !== 'Gear Philosophy' && c.title !== 'The 4-Block Practice Habit'
    );

    const generateRoutine = () => {
        const selectedExercises = shuffleArray(exercises).slice(0, 2);
        const selectedConcept = shuffleArray(practiceConcepts)[0];

        let html = '';
        selectedExercises.forEach((ex, index) => {
            html += `
                <div class="routine-item">
                    <h4><i class="fa-solid fa-guitar"></i> Drill ${index + 1}: ${ex.title}</h4>
                    <p>Category: ${ex.category} | <a href="${ex.yt}" target="_blank" rel="noopener noreferrer" style="color:#ff4444;text-decoration:none;"><i class="fa-brands fa-youtube"></i> Search</a></p>
                </div>
            `;
        });

        html += `
            <div class="routine-item concept-item">
                <h4><i class="fa-solid fa-lightbulb"></i> Focus Concept: ${selectedConcept.title}</h4>
                <p>Category: ${selectedConcept.category} | <a href="${selectedConcept.yt}" target="_blank" rel="noopener noreferrer" style="color:#ff4444;text-decoration:none;"><i class="fa-brands fa-youtube"></i> Search</a></p>
            </div>
        `;

        routineOutput.innerHTML = html;
        modal.classList.add('show');
    };

    generateBtn.addEventListener('click', generateRoutine);
    regenerateBtn.addEventListener('click', generateRoutine);

    closeBtn.addEventListener('click', () => modal.classList.remove('show'));

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('show');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });

    // ---------- Initial Render ----------
    const initialSong = getFocusedSong();
    if (initialSong) setBpm(initialSong.currentBpm);
    renderBeatDots();
    renderMomentum();
    renderWorkbench();
    renderMicroPlan();
    updateTimerUI();
});
