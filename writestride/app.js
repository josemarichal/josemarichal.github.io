/* WriteStride RLVR — Book Manuscript Sprint Companion */
(function () {
    const STORAGE_KEY = "writestride_rlvr_v1";

    const FAILURE_TAGS = [
        "Algorithmic Capture (Feeds/Phone)",
        "Email / Bureaucratic Creep",
        "Research Rabbit Hole",
        "Perfectionism / Line-Editing",
        "Scope Too Big / Overwhelm",
        "Feature / Research Creep",
        "Teaching / Grading Overload",
        "Missing Context Cue (Cold Start)",
        "Poor Sleep (<7h) / Fatigue",
        "Unclear Section Outline"
    ];

    const BOOK_LENSES = [
        {
            tag: "Principle 01 • One Building, Not the City",
            text: "Keep the scope as simple as possible. Shrink today down to one concrete paragraph or argument—do less to get it done."
        },
        {
            tag: "Principle 02 • Practice 'Good Enough'",
            text: "Done is better than right. When you start nitpicking, say 'screw it' and ship rough prose—you can revise in the next version."
        },
        {
            tag: "Principle 03 • Kill Extra Features",
            text: "Strip out extra citations, side tangents, and premature formatting. Make today's draft do one thing cleanly."
        },
        {
            tag: "Principle 04 • Make It Public, Quick",
            text: "Share rough sections early—a blog dispatch, colleague ping, or draft upload—because public accountability pulls work to completion."
        },
        {
            tag: "Dewey (1922) • Intelligent Habit",
            text: "Habit is not blind routine; it is adaptive conduct embedded in formative environments. Redesign the desk, not willpower."
        },
        {
            tag: "Chater & Loewenstein (2022) • s-Frame vs. i-Frame",
            text: "Individual willpower nudges (i-frame) fade fast. Use the Policy tab for structural environment fixes (s-frame)."
        },
        {
            tag: "Frey (1997) • Avoiding Crowding Out",
            text: "Constitutions for knaves crowd out intrinsic virtue. Treat binary unit tests as self-authored scaffolding—not surveillance."
        },
        {
            tag: "Chun (2016) & Williams (2018) • Attention Defense",
            text: "Every notification is proprietary habit capture competing against reflective authorship. Defend higher-order attention."
        },
        {
            tag: "Gardner & Rebar (2016) / Wood • Context Cues",
            text: "Habits fire from stable context cues, not heroics. Your Hemingway runway sentence is tomorrow's cue."
        },
        {
            tag: "Pedwell (2021) • Revolutionary Routines",
            text: "Transformation happens at the infrastructural level of minor, repeated everyday routines—750 words at a time."
        },
        {
            tag: "Anderson (2016) • Bleak Liberalism",
            text: "Writing a book under deadline isn't triumphalism—it's a sober, lived ethical habit sustained between skepticism and hope."
        },
        {
            tag: "Allen (2004) & Stitzlein (2014) • Inquiry as Practice",
            text: "Civic and scholarly dispositions grow through daily associative practice—touching the manuscript even on hard days."
        }
    ];

    const BOOK_MATRIX = [
        {
            title: "1. Liberal Virtues & Political Liberalism (Galston, Macedo, Rawls)",
            detail: "Habit = moral/epistemic dispositions for public reasonableness. Mechanism: civic associations & education. Vulnerability: neutrality vs. formative necessity."
        },
        {
            title: "2. Post-Liberal & Communitarian Critiques (Tocqueville, Deneen, Sandel)",
            detail: "Habit = embodied 'habits of the heart' in moral communities. Vulnerability: privatized market individualism & administrative 'democratic despotism.'"
        },
        {
            title: "3. Deweyan Pragmatism (Dewey, Stitzlein, Ansell, Pedwell)",
            detail: "Habit = intelligent, plastic, socially transacted conduct linking impulse and inquiry—never inert routine. Change happens by redesigning environments."
        },
        {
            title: "4. Empirical Political Behavior & Psychology (Green & Shachar, Wood, Palmer & Toff)",
            detail: "Habit = context-cued automaticity ('consuetude') strengthened in stable cues; breaks when environmental cues shift."
        },
        {
            title: "5. Behavioral Choice Architecture (Sunstein, Sugden, Chater & Loewenstein)",
            detail: "Habit = System-1 defaults steered via nudges. Critique: i-frame nudging delivers modest gains while diverting reform away from structural s-frame solutions."
        },
        {
            title: "6. Governmentality & Algorithmic Capture (Foucault, Rose, Chun, Susser et al.)",
            detail: "Habit = micro-governed attentional routines captured for machine legibility inside recommender feeds & AI personalization (Machine Liberalism)."
        }
    ];

    function todayISO() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }

    function defaultDeadlineISO() {
        const d = new Date();
        const year = d.getMonth() === 0 ? d.getFullYear() : d.getFullYear() + 1;
        return `${year}-01-31`;
    }

    function addDaysISO(iso, delta) {
        const [y, m, d] = iso.split("-").map(Number);
        const dt = new Date(y, m - 1, d + delta);
        const ny = dt.getFullYear();
        const nm = String(dt.getMonth() + 1).padStart(2, "0");
        const nd = String(dt.getDate()).padStart(2, "0");
        return `${ny}-${nm}-${nd}`;
    }

    function daysBetween(startIso, endIso) {
        const [y1, m1, d1] = startIso.split("-").map(Number);
        const [y2, m2, d2] = endIso.split("-").map(Number);
        const t1 = new Date(y1, m1 - 1, d1).getTime();
        const t2 = new Date(y2, m2 - 1, d2).getTime();
        return Math.round((t2 - t1) / 86400000);
    }

    function formatDateHuman(iso) {
        const [y, m, d] = iso.split("-").map(Number);
        const dt = new Date(y, m - 1, d);
        const label = dt.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
        return iso === todayISO() ? `Today • ${label}` : label;
    }

    function formatDeadlineShort(iso) {
        const [y, m, d] = iso.split("-").map(Number);
        const dt = new Date(y, m - 1, d);
        return dt.toLocaleDateString(undefined, { month: "short", day: "numeric" }).toUpperCase();
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function dayOfYearIndex() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        return Math.floor((now - start) / 86400000);
    }

    function defaultState() {
        return {
            config: {
                projectTitle: "Machine Liberalism",
                startDate: todayISO(),
                deadlineDate: defaultDeadlineISO(),
                startWords: 20000,
                targetWords: 65000,
                dailyWords: 750,
                touchMinutes: 15,
                touchWords: 200
            },
            days: {},
            patches: [
                { id: "p1", text: "One Building Rule: Name a tiny 2-paragraph target before opening the manuscript." },
                { id: "p2", text: "Say 'screw it' on rough sentences and drop [TK] instead of checking citations mid-draft." },
                { id: "p3", text: "Post or send a rough paragraph dispatch weekly—make it public before it feels polished." }
            ],
            lastCelebratedCamp: 0
        };
    }

    let state = loadState();
    let activeDate = todayISO();
    let lensIndex = dayOfYearIndex() % BOOK_LENSES.length;
    let mountainImg = new Image();
    mountainImg.src = "mountain_bg.jpg";
    let confetti = [];
    let confettiAnimId = null;

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaultState();
            const parsed = JSON.parse(raw);
            return {
                ...defaultState(),
                ...parsed,
                config: { ...defaultState().config, ...(parsed.config || {}) },
                days: parsed.days || {},
                patches: parsed.patches || defaultState().patches
            };
        } catch (e) {
            return defaultState();
        }
    }

    function saveState() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function getDay(iso) {
        if (!state.days[iso]) {
            state.days[iso] = {
                tests: { block: null, words: null, noedit: null, runway: null },
                words: null,
                oneBuilding: "",
                goodEnough: false,
                shippedPublic: false,
                traces: [],
                note: ""
            };
        } else {
            if (typeof state.days[iso].oneBuilding === "undefined") state.days[iso].oneBuilding = "";
            if (typeof state.days[iso].goodEnough === "undefined") state.days[iso].goodEnough = false;
            if (typeof state.days[iso].shippedPublic === "undefined") state.days[iso].shippedPublic = false;
        }
        return state.days[iso];
    }

    function showToast(msg) {
        const el = document.getElementById("toast");
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
    }

    // --- COMPUTED SPRINT & PACE METRICS ---
    function getSprintMeta() {
        const start = state.config.startDate;
        const end = state.config.deadlineDate;
        const sprintDays = Math.max(7, daysBetween(start, end) + 1);
        const maxPoints = sprintDays * 4;
        const camps = [
            Math.round(maxPoints * 0.25),
            Math.round(maxPoints * 0.50),
            Math.round(maxPoints * 0.75),
            maxPoints
        ];
        return { start, end, sprintDays, maxPoints, camps };
    }

    function getSprintDates() {
        const { start, sprintDays } = getSprintMeta();
        const arr = [];
        for (let i = 0; i < sprintDays; i++) {
            arr.push(addDaysISO(start, i));
        }
        return arr;
    }

    function computeSprintStats() {
        const sprintDates = getSprintDates();
        let passed = 0;
        let logged = 0;
        sprintDates.forEach((iso) => {
            const d = state.days[iso];
            if (!d || !d.tests) return;
            ["block", "words", "noedit", "runway"].forEach((k) => {
                if (d.tests[k] === 1) {
                    passed++;
                    logged++;
                } else if (d.tests[k] === 0) {
                    logged++;
                }
            });
        });
        const rate = logged > 0 ? Math.round((passed / logged) * 100) : 0;
        return { passed, logged, rate };
    }

    function getWordSeries() {
        return Object.keys(state.days)
            .sort()
            .filter((iso) => typeof state.days[iso].words === "number" && !isNaN(state.days[iso].words))
            .map((iso) => ({ iso, words: state.days[iso].words }));
    }

    function computePaceStats() {
        const series = getWordSeries();
        const cfg = state.config;
        const currentWords = series.length > 0 ? series[series.length - 1].words : cfg.startWords;
        const remaining = Math.max(0, cfg.targetWords - currentWords);
        const refDate = series.length > 0 ? series[series.length - 1].iso : todayISO();
        const daysLeft = Math.max(1, daysBetween(refDate, cfg.deadlineDate));
        const neededPace = Math.round(remaining / daysLeft);

        let rolling7Pace = null;
        if (series.length > 0) {
            const latest = series[series.length - 1];
            const cutoffIso = addDaysISO(latest.iso, -7);
            const anchorCandidates = series.filter((pt) => pt.iso <= cutoffIso);
            let anchorWords = cfg.startWords;
            let anchorIso = addDaysISO(cfg.startDate, -1);
            if (anchorCandidates.length > 0) {
                const anchor = anchorCandidates[anchorCandidates.length - 1];
                anchorWords = anchor.words;
                anchorIso = anchor.iso;
            }
            const spanDays = Math.max(1, daysBetween(anchorIso, latest.iso));
            rolling7Pace = Math.round((latest.words - anchorWords) / spanDays);
        }

        // Words added on activeDate relative to immediately preceding logged entry (or startWords)
        let activeDayDelta = null;
        const activeDay = state.days[activeDate];
        if (activeDay && typeof activeDay.words === "number" && !isNaN(activeDay.words)) {
            const prevEntries = series.filter((pt) => pt.iso < activeDate);
            const prevWords = prevEntries.length > 0 ? prevEntries[prevEntries.length - 1].words : cfg.startWords;
            activeDayDelta = activeDay.words - prevWords;
        }

        return {
            series,
            currentWords,
            remaining,
            daysLeft,
            neededPace,
            rolling7Pace,
            activeDayDelta
        };
    }

    // --- RENDER: HEADER & TODAY ---
    function renderHeader() {
        const stats = computeSprintStats();
        const meta = getSprintMeta();
        const dayIdx = daysBetween(meta.start, activeDate) + 1;
        const clampedDay = Math.max(1, Math.min(meta.sprintDays, dayIdx));
        const daysToDeadline = Math.max(0, daysBetween(todayISO(), meta.end));
        const dlLabel = formatDeadlineShort(meta.end);
        document.getElementById("sprintSubtitle").textContent =
            `Day ${clampedDay} of ${meta.sprintDays} • ${daysToDeadline}d to ${dlLabel}`;
        document.getElementById("headerScorePill").textContent = `${stats.passed} / ${meta.maxPoints}`;
    }

    function renderToday() {
        const lens = BOOK_LENSES[lensIndex % BOOK_LENSES.length];
        document.getElementById("lensTag").textContent = lens.tag;
        document.getElementById("lensText").textContent = `"${lens.text}"`;

        const day = getDay(activeDate);
        document.getElementById("activeDateLabel").textContent = formatDateHuman(activeDate);

        const tests = day.tests;
        const keys = ["block", "words", "noedit", "runway"];
        const passCount = keys.filter((k) => tests[k] === 1).length;
        const failCount = keys.filter((k) => tests[k] === 0).length;
        document.getElementById("dayScoreTag").textContent =
            `${passCount} / 4 VERIFIED` + (failCount > 0 ? ` • ${failCount} FAILED` : "");

        const cfg = state.config;
        const activeFloor = day.goodEnough
            ? Math.max(cfg.touchWords, Math.round(cfg.dailyWords / 2))
            : cfg.dailyWords;
        const defs = [
            {
                key: "block",
                title: "1. Touch the Manuscript",
                rule: `Opened the doc & wrote ≥ ${cfg.touchMinutes} min (or ≥ ${Number(cfg.touchWords).toLocaleString()} words) anytime today`
            },
            {
                key: "words",
                title: "2. Net Words Floor",
                rule: day.goodEnough
                    ? `Good Enough mode active — ≥ ${Number(activeFloor).toLocaleString()} rough words count as a full 1`
                    : `Shipped ≥ ${Number(activeFloor).toLocaleString()} net new or revised manuscript words today`
            },
            {
                key: "noedit",
                title: "3. Ship 1 \"Good Enough\" Unit",
                rule: "Moved 1 tiny subsection forward with [TK] holes intact — done beats right, no polishing"
            },
            {
                key: "runway",
                title: "4. Tomorrow's Runway Set",
                rule: "Left 1–2 starter sentences for tomorrow (Hemingway bridge) + saved backup"
            }
        ];

        const geBtn = document.getElementById("goodEnoughBtn");
        geBtn.classList.toggle("active", !!day.goodEnough);
        geBtn.textContent = day.goodEnough ? "Good Enough: On (Done > Right)" : "Good Enough: Off";
        document.getElementById("goodEnoughBanner").hidden = !day.goodEnough;
        document.getElementById("oneBuildingInput").value = day.oneBuilding || "";

        const listEl = document.getElementById("verifierList");
        listEl.innerHTML = defs.map((item) => {
            const val = tests[item.key];
            const cls = val === 1 ? "pass" : val === 0 ? "fail" : "";
            return `
                <div class="verifier-item ${cls}">
                    <div class="verifier-info">
                        <div class="verifier-title">${item.title}</div>
                        <div class="verifier-rule">${escapeHtml(item.rule)}</div>
                    </div>
                    <div class="binary-btns">
                        <button type="button" class="bin-btn ${val === 1 ? "active-pass" : ""}" data-key="${item.key}" data-val="1">1</button>
                        <button type="button" class="bin-btn ${val === 0 ? "active-fail" : ""}" data-key="${item.key}" data-val="0">0</button>
                    </div>
                </div>
            `;
        }).join("");

        listEl.querySelectorAll(".bin-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.key;
                const val = Number(btn.dataset.val);
                const prevScore = computeSprintStats().passed;
                day.tests[key] = day.tests[key] === val ? null : val;
                saveState();
                const newScore = computeSprintStats().passed;
                checkCampMilestone(prevScore, newScore);
                renderAll();
            });
        });

        // Word count & Quick Ship
        document.getElementById("manuscriptWordsInput").value = day.words !== null ? day.words : "";

        const shipBtn = document.getElementById("shipPublicBtn");
        shipBtn.classList.toggle("active", !!day.shippedPublic);
        shipBtn.textContent = day.shippedPublic ? "Shipped Publicly ✓" : "Shipped Publicly Today";
        const totalPublicShips = Object.values(state.days).filter((d) => d && d.shippedPublic).length;
        document.getElementById("publicShipsBadge").textContent = `${totalPublicShips} PUBLIC ${totalPublicShips === 1 ? "SHIP" : "SHIPS"}`;

        const pace = computePaceStats();
        const miniEl = document.getElementById("rollingMiniSummary");
        const dlShort = formatDeadlineShort(cfg.deadlineDate);
        if (pace.rolling7Pace !== null) {
            const deltaText = pace.activeDayDelta !== null
                ? ` • Session Δ: <strong>${pace.activeDayDelta >= 0 ? "+" : ""}${pace.activeDayDelta.toLocaleString()}</strong> words`
                : "";
            miniEl.innerHTML =
                `7-Day Pace: <strong>${pace.rolling7Pace.toLocaleString()} words/day</strong>${deltaText} • ` +
                `Needed for ${dlShort}: <strong>${pace.neededPace.toLocaleString()} words/day</strong> (${pace.remaining.toLocaleString()} left)`;
        } else {
            miniEl.innerHTML =
                `Target: <strong>${Number(cfg.targetWords).toLocaleString()}</strong> words by ${dlShort} • ` +
                `Needed Pace: <strong>${pace.neededPace.toLocaleString()} words/day</strong>`;
        }

        // Failure Tags + Auto-collapse drawer on clean days
        const hasNote = !!(day.note && day.note.trim());
        const drawer = document.getElementById("failureDrawer");
        drawer.open = failCount > 0 || (day.traces && day.traces.length > 0) || hasNote;
        document.getElementById("failureSummaryHint").textContent =
            failCount > 0 ? `${failCount} FAILED` : ((day.traces && day.traces.length > 0) || hasNote ? "NOTES LOGGED" : "COLLAPSED ON CLEAN DAYS");
        const tagGrid = document.getElementById("failureTagGrid");
        tagGrid.innerHTML = FAILURE_TAGS.map((tag) => {
            const sel = day.traces.includes(tag) ? "selected" : "";
            return `<button type="button" class="trace-tag ${sel}" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
        }).join("");

        tagGrid.querySelectorAll(".trace-tag").forEach((btn) => {
            btn.addEventListener("click", () => {
                const t = btn.dataset.tag;
                if (day.traces.includes(t)) {
                    day.traces = day.traces.filter((x) => x !== t);
                } else {
                    day.traces.push(t);
                }
                saveState();
                renderToday();
                renderPolicy();
            });
        });

        document.getElementById("dayNoteInput").value = day.note || "";
    }

    // --- MOUNTAIN ASCENT CANVAS (SCALED TO SPRINT MAX POINTS) ---
    function getWaypoints() {
        const dlLabel = formatDeadlineShort(state.config.deadlineDate);
        return [
            { x: 0.15, y: 0.85, label: "BASE" },
            { x: 0.85, y: 0.65, label: "PART I" },
            { x: 0.45, y: 0.50, label: "PART II" },
            { x: 0.80, y: 0.35, label: "PART III" },
            { x: 0.35, y: 0.15, label: dlLabel }
        ];
    }

    function getPathPoint(score, maxPoints) {
        const wps = getWaypoints();
        const clamped = Math.max(0, Math.min(maxPoints, score));
        const segSize = maxPoints / 4;
        const seg = Math.min(3, Math.floor(clamped / segSize));
        const t = segSize > 0 ? (clamped - seg * segSize) / segSize : 0;
        const a = wps[seg];
        const b = wps[seg + 1];
        return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t
        };
    }

    function checkCampMilestone(prev, next) {
        const { maxPoints, camps } = getSprintMeta();
        for (const c of camps) {
            if (prev < c && next >= c && state.lastCelebratedCamp < c) {
                state.lastCelebratedCamp = c;
                saveState();
                showToast(`MILESTONE REACHED! ${c} / ${maxPoints} RLVR Points!`);
                spawnConfetti(c, maxPoints);
            }
        }
    }

    function spawnConfetti(score, maxPoints) {
        const canvas = document.getElementById("mountainCanvas");
        const pt = getPathPoint(score, maxPoints);
        const ox = pt.x * canvas.width;
        const oy = pt.y * canvas.height;
        const colors = ["#f59e0b", "#fbbf24", "#2dd4bf", "#f8f3eb", "#fb7185"];
        confetti = [];
        for (let i = 0; i < 90; i++) {
            confetti.push({
                x: ox,
                y: oy,
                vx: (Math.random() - 0.5) * 14,
                vy: Math.random() * -14 - 2,
                color: colors[i % colors.length],
                life: 40 + Math.random() * 35
            });
        }
        if (!confettiAnimId) animateConfetti();
    }

    function animateConfetti() {
        if (confetti.length === 0) {
            confettiAnimId = null;
            return;
        }
        confetti.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.45;
            p.life -= 1;
        });
        confetti = confetti.filter((p) => p.life > 0);
        drawMountainCanvas();
        confettiAnimId = requestAnimationFrame(animateConfetti);
    }

    function drawMountainCanvas() {
        const canvas = document.getElementById("mountainCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const w = canvas.width;
        const h = canvas.height;

        ctx.clearRect(0, 0, w, h);

        if (mountainImg.complete && mountainImg.naturalWidth > 0) {
            ctx.drawImage(mountainImg, 0, 0, w, h);
            ctx.fillStyle = "rgba(20, 15, 11, 0.50)";
            ctx.fillRect(0, 0, w, h);
        } else {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, "#1c1714");
            grad.addColorStop(1, "#2c231c");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
        }

        const { maxPoints, camps } = getSprintMeta();
        const stats = computeSprintStats();
        const score = Math.min(maxPoints, stats.passed);
        const wps = getWaypoints();

        ctx.save();
        ctx.beginPath();
        wps.forEach((wp, i) => {
            if (i === 0) ctx.moveTo(wp.x * w, wp.y * h);
            else ctx.lineTo(wp.x * w, wp.y * h);
        });
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        ctx.stroke();
        ctx.restore();

        if (score > 0) {
            ctx.save();
            ctx.beginPath();
            for (let s = 0; s <= score; s++) {
                const pt = getPathPoint(s, maxPoints);
                if (s === 0) ctx.moveTo(pt.x * w, pt.y * h);
                else ctx.lineTo(pt.x * w, pt.y * h);
            }
            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 6;
            ctx.lineCap = "round";
            ctx.stroke();
            ctx.restore();
        }

        const campThresholds = [0, ...camps];
        wps.forEach((wp, idx) => {
            const reached = score >= campThresholds[idx];
            const px = wp.x * w;
            const py = wp.y * h;

            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fillStyle = reached ? "#f59e0b" : "#29221c";
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#f8f3eb";
            ctx.stroke();

            ctx.font = "bold 16px 'Space Mono', monospace";
            ctx.fillStyle = "#f8f3eb";
            ctx.textAlign = "center";
            ctx.fillText(wp.label, px, py - 18);
        });

        const cur = getPathPoint(score, maxPoints);
        const cx = cur.x * w;
        const cy = cur.y * h;

        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 158, 11, 0.34)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#f59e0b";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#14110f";
        ctx.stroke();

        confetti.forEach((p) => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, 6, 6);
        });
    }

    function renderClimb() {
        const cfg = state.config;
        const meta = getSprintMeta();
        const stats = computeSprintStats();
        const score = Math.min(meta.maxPoints, stats.passed);
        const [c1, c2, c3, c4] = meta.camps;

        document.getElementById("climbCardTitle").textContent = `${cfg.projectTitle} Ascent`;

        const campName =
            score >= c4 ? `${formatDeadlineShort(cfg.deadlineDate)} SUMMIT` :
            score >= c3 ? `PART III (${c3}+)` :
            score >= c2 ? `PART II (${c2}+)` :
            score >= c1 ? `PART I (${c1}+)` : "BASE CAMP";

        const nextTarget = meta.camps.find((c) => score < c);
        const nextCamp = nextTarget ? `${nextTarget - score} pts` : "DONE";

        document.getElementById("campBadge").textContent = campName;
        document.getElementById("climbPointsVal").textContent = `${score} / ${meta.maxPoints}`;
        document.getElementById("climbRateVal").textContent = `${stats.rate}%`;
        document.getElementById("nextCampVal").textContent = nextCamp;

        drawMountainCanvas();

        // Outer-Loop Burn-Up Chart & RLVR Calibration
        const pace = computePaceStats();
        const pctComplete = cfg.targetWords > 0
            ? Math.min(100, Math.round((pace.currentWords / cfg.targetWords) * 100))
            : 0;
        document.getElementById("totalWordsVal").textContent =
            `${(pace.currentWords / 1000).toFixed(1)}k (${pctComplete}%)`;
        document.getElementById("neededPaceVal").textContent = `${pace.neededPace.toLocaleString()}/d`;

        const svg = document.getElementById("wordChartSvg");
        const calBox = document.getElementById("calibrationBox");

        const padX = 18;
        const padY = 18;
        const plotW = 340 - padX * 2;
        const plotH = 160 - padY * 2;
        const totalSpan = Math.max(1, daysBetween(cfg.startDate, cfg.deadlineDate));

        const allY = [cfg.startWords, cfg.targetWords, ...pace.series.map((p) => p.words)];
        const minW = Math.min(...allY);
        const maxW = Math.max(...allY, minW + 1000);

        const dateToX = (iso) => {
            const d = Math.max(0, Math.min(totalSpan, daysBetween(cfg.startDate, iso)));
            return padX + (d / totalSpan) * plotW;
        };
        const wordsToY = (wVal) => padY + ((maxW - wVal) / (maxW - minW || 1)) * plotH;

        const idealLine = `M ${dateToX(cfg.startDate).toFixed(1)} ${wordsToY(cfg.startWords).toFixed(1)} L ${dateToX(cfg.deadlineDate).toFixed(1)} ${wordsToY(cfg.targetWords).toFixed(1)}`;
        const dlShort = formatDeadlineShort(cfg.deadlineDate);

        if (pace.series.length === 0) {
            document.getElementById("rollingAvgVal").textContent = "--";
            svg.innerHTML = `
                <path d="${idealLine}" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="5 4" opacity="0.75" />
                <text x="170" y="88" fill="#b5a898" font-size="11" font-family="Space Mono, monospace" text-anchor="middle">Log manuscript word counts to plot vs. ${dlShort}</text>
                <text x="10" y="14" fill="#2dd4bf" font-size="9" font-family="Space Mono, monospace">Target: ${(cfg.targetWords / 1000).toFixed(0)}k by ${dlShort}</text>
                <text x="10" y="152" fill="#b5a898" font-size="9" font-family="Space Mono, monospace">Start: ${(cfg.startWords / 1000).toFixed(0)}k</text>
            `;
            calBox.textContent = "Log at least 3 days of binary tests and manuscript word counts to activate automatic RLVR pace calibration diagnostics.";
            return;
        }

        document.getElementById("rollingAvgVal").textContent = `${pace.rolling7Pace.toLocaleString()}/d`;

        const actualPts = [{ iso: cfg.startDate, words: cfg.startWords }, ...pace.series.filter((p) => p.iso >= cfg.startDate)];
        const actualPath = actualPts.map((p, i) =>
            `${i === 0 ? "M" : "L"} ${dateToX(p.iso).toFixed(1)} ${wordsToY(p.words).toFixed(1)}`
        ).join(" ");
        const dots = pace.series.map((p) =>
            `<circle cx="${dateToX(p.iso).toFixed(1)}" cy="${wordsToY(p.words).toFixed(1)}" r="3.5" fill="#fbbf24" stroke="#14110f" stroke-width="1" />`
        ).join("");

        svg.innerHTML = `
            <path d="${idealLine}" fill="none" stroke="#2dd4bf" stroke-width="1.8" stroke-dasharray="4 4" opacity="0.8" />
            <path d="${actualPath}" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            ${dots}
            <text x="10" y="14" fill="#2dd4bf" font-size="9" font-family="Space Mono, monospace">Glide Path: ${(cfg.targetWords / 1000).toFixed(0)}k (${dlShort})</text>
            <text x="330" y="14" fill="#fbbf24" font-size="9" font-family="Space Mono, monospace" text-anchor="end">Now: ${(pace.currentWords / 1000).toFixed(1)}k</text>
            <text x="10" y="152" fill="#b5a898" font-size="9" font-family="Space Mono, monospace">Start: ${(cfg.startWords / 1000).toFixed(0)}k</text>
        `;

        // RLVR Calibration Diagnostic
        if (pace.series.length >= 3 && stats.logged >= 8) {
            if (stats.rate >= 85 && pace.rolling7Pace < pace.neededPace * 0.85) {
                calBox.innerHTML =
                    `<strong>CALIBRATION ALERT:</strong> Your daily pass rate is high (${stats.rate}%), but your 7-day rolling pace (${pace.rolling7Pace.toLocaleString()} words/day) trails the ${pace.neededPace.toLocaleString()} words/day needed for ${dlShort}. Raise your <strong>Daily Net Words Floor</strong> on the Sprint tab or tighten your [TK] drafting discipline.`;
            } else if (stats.rate < 75) {
                calBox.innerHTML =
                    `<strong>POLICY UPDATE NEEDED:</strong> Your daily writing pass rate is ${stats.rate}%. Don&rsquo;t raise your word quota yet&mdash;open the <strong>Policy</strong> tab and patch your #1 recurring failure trace first.`;
            } else {
                calBox.innerHTML =
                    `<strong>ON TRACK FOR ${dlShort}:</strong> Daily pass rate is ${stats.rate}% and your 7-day rolling pace (${pace.rolling7Pace.toLocaleString()} words/day) clears the ${pace.neededPace.toLocaleString()} words/day needed. Keep running the policy.`;
            }
        } else {
            calBox.textContent = "Keep logging! After 3+ word-count entries and 8+ binary tests, RLVR will diagnose whether to patch your environment or raise word targets.";
        }
    }

    // --- RENDER: POLICY TAB ---
    function renderPolicy() {
        const counts = {};
        Object.values(state.days).forEach((d) => {
            (d.traces || []).forEach((t) => {
                counts[t] = (counts[t] || 0) + 1;
            });
        });

        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const listEl = document.getElementById("traceBreakdownList");

        if (sorted.length === 0) {
            listEl.innerHTML = `<p class="helper-note" style="margin:0;">No failure traces tagged yet. When a writing unit test fails (0), tag the friction on the Today tab to see patterns here.</p>`;
        } else {
            const maxC = sorted[0][1];
            listEl.innerHTML = sorted.map(([tag, count]) => `
                <div class="trace-bar-row">
                    <div class="trace-bar-top">
                        <span>${escapeHtml(tag)}</span>
                        <span style="font-family:var(--font-mono);color:#fda4af;">${count}x</span>
                    </div>
                    <div class="trace-bar-track">
                        <div class="trace-bar-fill" style="width:${Math.round((count / maxC) * 100)}%"></div>
                    </div>
                </div>
            `).join("");
        }

        const patchUl = document.getElementById("policyPatchList");
        patchUl.innerHTML = state.patches.map((p) => `
            <li class="patch-item">
                <span>${escapeHtml(p.text)}</span>
                <button type="button" class="patch-del" data-id="${escapeHtml(p.id)}" aria-label="Remove patch">&times;</button>
            </li>
        `).join("");

        patchUl.querySelectorAll(".patch-del").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.patches = state.patches.filter((x) => x.id !== btn.dataset.id);
                saveState();
                renderPolicy();
            });
        });

        // Book Framing Matrix
        document.getElementById("bookMatrixList").innerHTML = BOOK_MATRIX.map((m) => `
            <div class="matrix-item">
                <strong>${escapeHtml(m.title)}</strong>
                <div>${escapeHtml(m.detail)}</div>
            </div>
        `).join("");
    }

    // --- RENDER: SPRINT SCOREBOARD & SETTINGS ---
    function renderLog() {
        const meta = getSprintMeta();
        document.getElementById("scoreboardTitle").textContent = `${meta.sprintDays}-Day Manuscript Scoreboard`;
        const sprintDates = getSprintDates();
        const grid = document.getElementById("scoreboardGrid");
        grid.innerHTML = sprintDates.map((iso, idx) => {
            const d = state.days[iso];
            const tests = d ? d.tests : {};
            const dots = ["block", "words", "noedit", "runway"].map((k) => {
                const v = tests[k];
                const cls = v === 1 ? "p" : v === 0 ? "f" : "";
                return `<span class="dot ${cls}"></span>`;
            }).join("");
            const isActive = iso === activeDate ? "active-day" : "";
            return `
                <div class="day-cell ${isActive}" data-iso="${iso}" title="${iso}">
                    <div class="day-num">D${idx + 1}</div>
                    <div class="dot-row">${dots}</div>
                </div>
            `;
        }).join("");

        grid.querySelectorAll(".day-cell").forEach((cell) => {
            cell.addEventListener("click", () => {
                activeDate = cell.dataset.iso;
                switchTab("today");
                renderAll();
            });
        });

        const c = state.config;
        document.getElementById("cfgProjectTitle").value = c.projectTitle;
        document.getElementById("cfgStartDate").value = c.startDate;
        document.getElementById("cfgDeadlineDate").value = c.deadlineDate;
        document.getElementById("cfgStartWords").value = c.startWords;
        document.getElementById("cfgTargetWords").value = c.targetWords;
        document.getElementById("cfgDailyWords").value = c.dailyWords;
        document.getElementById("cfgTouchMinutes").value = c.touchMinutes;
        document.getElementById("cfgTouchWords").value = c.touchWords;
    }

    function renderAll() {
        renderHeader();
        renderToday();
        renderClimb();
        renderPolicy();
        renderLog();
    }

    // --- NAVIGATION & EVENT LISTENERS ---
    function switchTab(tabName) {
        document.querySelectorAll(".tab-view").forEach((v) => v.classList.remove("active"));
        document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
        document.getElementById(`tab-${tabName}`).classList.add("active");
        document.querySelector(`.nav-tab[data-tab="${tabName}"]`).classList.add("active");
        if (tabName === "climb") drawMountainCanvas();
    }

    document.querySelectorAll(".nav-tab").forEach((btn) => {
        btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("prevDayBtn").addEventListener("click", () => {
        activeDate = addDaysISO(activeDate, -1);
        renderAll();
    });

    document.getElementById("nextDayBtn").addEventListener("click", () => {
        activeDate = addDaysISO(activeDate, 1);
        renderAll();
    });

    document.getElementById("nextLensBtn").addEventListener("click", () => {
        lensIndex = (lensIndex + 1) % BOOK_LENSES.length;
        renderToday();
    });

    document.getElementById("goodEnoughBtn").addEventListener("click", () => {
        const day = getDay(activeDate);
        day.goodEnough = !day.goodEnough;
        saveState();
        renderToday();
        showToast(day.goodEnough ? "Good Enough mode on — done > right" : "Standard floor restored");
    });

    document.getElementById("oneBuildingInput").addEventListener("input", (e) => {
        const day = getDay(activeDate);
        day.oneBuilding = e.target.value;
        saveState();
    });

    document.getElementById("shipPublicBtn").addEventListener("click", () => {
        const day = getDay(activeDate);
        day.shippedPublic = !day.shippedPublic;
        saveState();
        renderToday();
        showToast(day.shippedPublic ? "Marked shipped publicly" : "Public ship cleared");
    });

    document.getElementById("copyDispatchBtn").addEventListener("click", () => {
        const day = getDay(activeDate);
        const meta = getSprintMeta();
        const dayIdx = Math.max(1, Math.min(meta.sprintDays, daysBetween(meta.start, activeDate) + 1));
        const passCount = ["block", "words", "noedit", "runway"].filter((k) => day.tests[k] === 1).length;
        const parts = [
            `WriteStride Day ${dayIdx}`,
            state.config.projectTitle,
            `${passCount}/4${day.goodEnough ? " [Good Enough]" : ""}`
        ];
        if (day.oneBuilding && day.oneBuilding.trim()) {
            parts.push(`One Building: ${day.oneBuilding.trim()}`);
        }
        if (day.words !== null && !isNaN(day.words)) {
            parts.push(`${Number(day.words).toLocaleString()} words`);
        }
        const dispatch = parts.join(" • ");
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(dispatch).then(() => {
                showToast("Dispatch copied — paste anywhere public");
            }).catch(() => showToast(dispatch));
        } else {
            showToast("Dispatch ready");
        }
    });

    document.getElementById("saveWordsBtn").addEventListener("click", () => {
        const val = parseInt(document.getElementById("manuscriptWordsInput").value, 10);
        const day = getDay(activeDate);
        day.words = isNaN(val) ? null : val;
        saveState();
        renderAll();
        showToast("Manuscript word count saved");
    });

    document.getElementById("saveNoteBtn").addEventListener("click", () => {
        const day = getDay(activeDate);
        day.note = document.getElementById("dayNoteInput").value.trim();
        saveState();
        showToast("Trace note saved");
    });

    document.getElementById("addPatchBtn").addEventListener("click", () => {
        const inp = document.getElementById("newPatchInput");
        const txt = inp.value.trim();
        if (!txt) return;
        state.patches.unshift({ id: `p_${Date.now()}`, text: txt });
        inp.value = "";
        saveState();
        renderPolicy();
        showToast("Policy patch added");
    });

    document.getElementById("saveSettingsBtn").addEventListener("click", () => {
        const startDate = document.getElementById("cfgStartDate").value || todayISO();
        const deadlineDate = document.getElementById("cfgDeadlineDate").value || defaultDeadlineISO();
        state.config = {
            projectTitle: document.getElementById("cfgProjectTitle").value.trim() || "Machine Liberalism",
            startDate,
            deadlineDate: deadlineDate >= startDate ? deadlineDate : addDaysISO(startDate, 30),
            startWords: parseInt(document.getElementById("cfgStartWords").value, 10) || 0,
            targetWords: parseInt(document.getElementById("cfgTargetWords").value, 10) || 65000,
            dailyWords: parseInt(document.getElementById("cfgDailyWords").value, 10) || 750,
            touchMinutes: parseInt(document.getElementById("cfgTouchMinutes").value, 10) || 15,
            touchWords: parseInt(document.getElementById("cfgTouchWords").value, 10) || 200
        };
        saveState();
        renderAll();
        showToast("Manuscript calibration updated");
    });

    document.getElementById("exportDataBtn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `writestride_rlvr_backup_${todayISO()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    });

    document.getElementById("importDataInput").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const imported = JSON.parse(reader.result);
                state = {
                    ...defaultState(),
                    ...imported,
                    config: { ...defaultState().config, ...(imported.config || {}) }
                };
                saveState();
                renderAll();
                showToast("Backup restored");
            } catch (err) {
                showToast("Invalid JSON file");
            }
        };
        reader.readAsText(file);
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
        if (!confirm("Reset all WriteStride RLVR logs and start fresh?")) return;
        state = defaultState();
        saveState();
        activeDate = todayISO();
        renderAll();
        showToast("Sprint reset");
    });

    mountainImg.onload = () => drawMountainCanvas();
    renderAll();
})();
