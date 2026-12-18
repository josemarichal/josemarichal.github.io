/* FitStride RLVR — 30-Day Mobility, Strength & Endurance Companion */
(function () {
    const STORAGE_KEY = "fitstride_rlvr_v1";

    const FAILURE_TAGS = [
        "Skipped Warm-Up",
        "Load Jump Too Fast",
        "Back-to-Back Hard Days",
        "Tight Hips / Desk Sitting",
        "Perfectionism / All-or-Nothing",
        "Overcomplicated Workout",
        "Restless Night / Poor Sleep",
        "Late Caffeine / Alcohol",
        "Schedule / Teaching Crunch",
        "Pushed Through Twinge"
    ];

    // Alternating Upper/Lower lifting every other day, Endurance in between, 1 Rest Day per week
    const WEEKLY_ROTATION = [
        "Strength",  // Day 1: Upper / Lower rotation
        "Endurance", // Day 2: Incline Walk / Stairs / Row
        "Strength",  // Day 3
        "Endurance", // Day 4
        "Strength",  // Day 5
        "Endurance", // Day 6
        "Rest"       // Day 7: Scheduled recovery
    ];

    const MODE_SHORT = {
        Strength: "S",
        Endurance: "E",
        Rest: "R",
        Rehab: "H"
    };

    function todayISO() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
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

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function defaultState() {
        return {
            config: {
                startDate: todayISO(),
                mobilityMin: 10,
                sessionMin: 30,
                weeklyEnduranceMin: 90,
                caffeineCutoff: "2:00 PM",
                alcoholCutoff: "7:30 PM"
            },
            days: {},
            patches: [
                { id: "p1", text: "5 min shoulder/hip mobility before every lifting session—no cold first sets." },
                { id: "p2", text: "Swap immediately to Rehab mode on any sharp twinge to protect momentum." },
                { id: "p3", text: "Switch to herbal tea after 2:00 PM and finish any drink 3h before bed (C1)." }
            ],
            lastCelebratedCamp: 0
        };
    }

    let state = loadState();
    let activeDate = todayISO();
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

    function suggestedModeFor(iso) {
        const diff = daysBetween(state.config.startDate, iso);
        const idx = ((diff % 7) + 7) % 7;
        return WEEKLY_ROTATION[idx];
    }

    function getDay(iso) {
        if (!state.days[iso]) {
            state.days[iso] = {
                mode: suggestedModeFor(iso),
                tests: { mobility: null, slot: null, nopain: null, sleepfuel: null },
                readiness: null,
                enduranceMin: null,
                oneMove: "",
                goodEnough: false,
                sharedPublic: false,
                traces: [],
                note: ""
            };
        } else {
            if (!state.days[iso].mode) state.days[iso].mode = suggestedModeFor(iso);
            if (typeof state.days[iso].oneMove === "undefined") state.days[iso].oneMove = "";
            if (typeof state.days[iso].goodEnough === "undefined") state.days[iso].goodEnough = false;
            if (typeof state.days[iso].sharedPublic === "undefined") state.days[iso].sharedPublic = false;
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

    // --- COMPUTED METRICS ---
    function getSprintDates() {
        const arr = [];
        for (let i = 0; i < 30; i++) {
            arr.push(addDaysISO(state.config.startDate, i));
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
            ["mobility", "slot", "nopain", "sleepfuel"].forEach((k) => {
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

    function getReadinessSeries() {
        const entries = Object.keys(state.days)
            .sort()
            .filter((iso) => typeof state.days[iso].readiness === "number" && !isNaN(state.days[iso].readiness))
            .map((iso) => ({ iso, readiness: state.days[iso].readiness }));

        return entries.map((pt, idx) => {
            const win = entries.slice(Math.max(0, idx - 6), idx + 1);
            const avg = win.reduce((s, x) => s + x.readiness, 0) / win.length;
            return { ...pt, rolling: avg };
        });
    }

    function getWeeklyEnduranceMin(refIso) {
        const cutoff = addDaysISO(refIso, -6);
        let sum = 0;
        Object.keys(state.days).forEach((iso) => {
            if (iso >= cutoff && iso <= refIso) {
                const m = state.days[iso].enduranceMin;
                if (typeof m === "number" && !isNaN(m)) sum += m;
            }
        });
        return sum;
    }

    function slotRuleForMode(mode, sessionMin, goodEnough) {
        const floorMin = Math.min(15, sessionMin || 15);
        if (goodEnough && mode === "Strength") {
            return `Good Enough floor: ≥ ${floorMin} min or just 1–2 main lifts with clean form (= 1; kill accessories)`;
        }
        if (goodEnough && mode === "Endurance") {
            return `Good Enough floor: ≥ ${floorMin} min easy incline walk, stairs, or row (= 1; done > skipped)`;
        }
        if (mode === "Strength") {
            return `Completed Upper or Lower strength session (≥ ${sessionMin} min, controlled form)`;
        }
        if (mode === "Endurance") {
            return `Completed ≥ ${sessionMin} min Zone-2 incline walk, stair climber, or rowing`;
        }
        if (mode === "Rest") {
            return "Honored planned rest day (no heavy lifting; light walking & mobility = 1)";
        }
        return "Trained around discomfort: pain-free PT/mobility or uninjured zone work (= 1)";
    }

    // --- RENDER: HEADER & TODAY ---
    function renderHeader() {
        const stats = computeSprintStats();
        const dayIdx = daysBetween(state.config.startDate, activeDate) + 1;
        const clampedDay = Math.max(1, Math.min(30, dayIdx));
        document.getElementById("sprintSubtitle").textContent =
            `Day ${clampedDay} of 30 • Mobility, Strength & Endurance`;
        document.getElementById("headerScorePill").textContent = `${stats.passed} / 120`;
    }

    function renderToday() {
        const day = getDay(activeDate);
        document.getElementById("activeDateLabel").textContent = formatDateHuman(activeDate);

        const tests = day.tests;
        const keys = ["mobility", "slot", "nopain", "sleepfuel"];
        const passCount = keys.filter((k) => tests[k] === 1).length;
        const failCount = keys.filter((k) => tests[k] === 0).length;
        document.getElementById("dayScoreTag").textContent =
            `${passCount} / 4 VERIFIED` + (failCount > 0 ? ` • ${failCount} FAILED` : "");

        // Mode Pills
        const suggested = suggestedModeFor(activeDate);
        const sprintDayNum = daysBetween(state.config.startDate, activeDate) + 1;
        let splitHint = "";
        if (day.mode === "Strength") {
            const liftIndex = Math.floor((((sprintDayNum - 1) % 7) + 7) % 7 / 2);
            splitHint = liftIndex % 2 === 0 ? " (Suggested: Upper Focus)" : " (Suggested: Lower Focus)";
        }
        document.querySelectorAll("#modeSelector .mode-btn").forEach((btn) => {
            btn.classList.toggle("active", day.mode === btn.dataset.mode);
        });
        document.getElementById("modeHintText").textContent =
            day.mode === "Rehab"
                ? "Rehab Mode active: protecting an injured joint with pain-free movement scores a full 1."
                : `Active slot: ${day.mode}${splitHint} • Rotation default: ${suggested}`;

        const geBtn = document.getElementById("goodEnoughBtn");
        geBtn.classList.toggle("active", !!day.goodEnough);
        geBtn.textContent = day.goodEnough ? "Good Enough (15m Floor): On" : "Good Enough (15m Floor): Off";
        document.getElementById("goodEnoughBanner").hidden = !day.goodEnough;
        document.getElementById("oneMoveInput").value = day.oneMove || "";

        const cfg = state.config;
        const defs = [
            {
                key: "mobility",
                title: "1. Daily Mobility Floor",
                rule: `≥ ${cfg.mobilityMin} min joint mobility, warm-up, or stretching anytime today`
            },
            {
                key: "slot",
                title: `2. Today's Slot (${day.mode})`,
                rule: slotRuleForMode(day.mode, cfg.sessionMin, day.goodEnough)
            },
            {
                key: "nopain",
                title: "3. Dead Hangs & Alexander Reset",
                rule: "Completed dead hangs (≥ 60s total) or Alexander Technique alignment (constructive rest / neck-spine release)"
            },
            {
                key: "sleepfuel",
                title: "4. Clean Sleep Fuel (C1)",
                rule: `No caffeine after ${cfg.caffeineCutoff} & no alcohol after ${cfg.alcoholCutoff} (3h pre-bed)`
            }
        ];

        const listEl = document.getElementById("verifierList");
        listEl.innerHTML = defs.map((item) => {
            const val = tests[item.key];
            const cls = val === 1 ? "pass" : val === 0 ? "fail" : "";
            return `
                <div class="verifier-item ${cls}">
                    <div class="verifier-info">
                        <div class="verifier-title">${escapeHtml(item.title)}</div>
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

        // Readiness, Endurance & Quick Check-In
        document.querySelectorAll("#readinessRow .readiness-btn").forEach((btn) => {
            btn.classList.toggle("active", day.readiness === Number(btn.dataset.val));
        });
        document.getElementById("enduranceMinInput").value = day.enduranceMin !== null ? day.enduranceMin : "";

        const shareBtn = document.getElementById("shareCheckInBtn");
        shareBtn.classList.toggle("active", !!day.sharedPublic);
        shareBtn.textContent = day.sharedPublic ? "Check-In Shared ✓" : "Copy Quick Check-In";
        const totalPublicShares = Object.values(state.days).filter((d) => d && d.sharedPublic).length;
        document.getElementById("publicCheckInsBadge").textContent = `${totalPublicShares} PUBLIC CHECK-${totalPublicShares === 1 ? "IN" : "INS"}`;

        const rSeries = getReadinessSeries();
        const weeklyCardio = getWeeklyEnduranceMin(activeDate);
        const miniEl = document.getElementById("rollingMiniSummary");
        if (rSeries.length > 0) {
            const latest = rSeries[rSeries.length - 1];
            miniEl.innerHTML =
                `7-Day Readiness: <strong>${latest.rolling.toFixed(1)} / 5.0</strong> • ` +
                `7-Day Endurance: <strong>${weeklyCardio} / ${cfg.weeklyEnduranceMin} min</strong>`;
        } else {
            miniEl.innerHTML =
                `7-Day Endurance: <strong>${weeklyCardio} / ${cfg.weeklyEnduranceMin} min</strong> • ` +
                `Tap readiness 1&ndash;5 to activate overtraining protection.`;
        }

        // Failure Tags + Auto-collapse drawer on clean days
        const lowReadiness = day.readiness !== null && day.readiness <= 2;
        const hasNote = !!(day.note && day.note.trim());
        const drawer = document.getElementById("failureDrawer");
        drawer.open = failCount > 0 || lowReadiness || (day.traces && day.traces.length > 0) || hasNote;
        document.getElementById("failureSummaryHint").textContent =
            failCount > 0 ? `${failCount} FAILED` : (lowReadiness ? "LOW READINESS" : ((day.traces && day.traces.length > 0) || hasNote ? "NOTES LOGGED" : "COLLAPSED ON CLEAN DAYS"));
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

    // --- MOUNTAIN ASCENT CANVAS (120-STEP PATH) ---
    const WAYPOINTS = [
        { x: 0.15, y: 0.85, label: "BASE" },
        { x: 0.85, y: 0.65, label: "MOBILITY" },
        { x: 0.45, y: 0.50, label: "STRENGTH" },
        { x: 0.80, y: 0.35, label: "ENDURANCE" },
        { x: 0.35, y: 0.15, label: "LONGEVITY" }
    ];

    function getPathPoint(score) {
        const clamped = Math.max(0, Math.min(120, score));
        const seg = Math.min(3, Math.floor(clamped / 30));
        const t = (clamped - seg * 30) / 30;
        const a = WAYPOINTS[seg];
        const b = WAYPOINTS[seg + 1];
        return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t
        };
    }

    function checkCampMilestone(prev, next) {
        const camps = [30, 60, 90, 120];
        for (const c of camps) {
            if (prev < c && next >= c && state.lastCelebratedCamp < c) {
                state.lastCelebratedCamp = c;
                saveState();
                showToast(`CAMP REACHED! ${c} / 120 Longevity Points!`);
                spawnConfetti(c);
            }
        }
    }

    function spawnConfetti(score) {
        const canvas = document.getElementById("mountainCanvas");
        const pt = getPathPoint(score);
        const ox = pt.x * canvas.width;
        const oy = pt.y * canvas.height;
        const colors = ["#34d399", "#38bdf8", "#a7f3d0", "#ffffff", "#fbbf24"];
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
            ctx.fillStyle = "rgba(8, 22, 18, 0.50)";
            ctx.fillRect(0, 0, w, h);
        } else {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, "#0d221b");
            grad.addColorStop(1, "#16352a");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
        }

        const stats = computeSprintStats();
        const score = Math.min(120, stats.passed);

        ctx.save();
        ctx.beginPath();
        WAYPOINTS.forEach((wp, i) => {
            if (i === 0) ctx.moveTo(wp.x * w, wp.y * h);
            else ctx.lineTo(wp.x * w, wp.y * h);
        });
        ctx.strokeStyle = "rgba(236, 247, 242, 0.35)";
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        ctx.stroke();
        ctx.restore();

        if (score > 0) {
            ctx.save();
            ctx.beginPath();
            for (let s = 0; s <= score; s++) {
                const pt = getPathPoint(s);
                if (s === 0) ctx.moveTo(pt.x * w, pt.y * h);
                else ctx.lineTo(pt.x * w, pt.y * h);
            }
            ctx.strokeStyle = "#34d399";
            ctx.lineWidth = 6;
            ctx.lineCap = "round";
            ctx.stroke();
            ctx.restore();
        }

        WAYPOINTS.forEach((wp, idx) => {
            const reached = score >= idx * 30;
            const px = wp.x * w;
            const py = wp.y * h;

            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fillStyle = reached ? "#34d399" : "#192e27";
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#ecf7f2";
            ctx.stroke();

            ctx.font = "bold 15px 'Space Mono', monospace";
            ctx.fillStyle = "#ecf7f2";
            ctx.textAlign = "center";
            ctx.fillText(wp.label, px, py - 18);
        });

        const cur = getPathPoint(score);
        const cx = cur.x * w;
        const cy = cur.y * h;

        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(52, 211, 153, 0.34)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#34d399";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#0a1411";
        ctx.stroke();

        confetti.forEach((p) => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, 6, 6);
        });
    }

    function renderClimb() {
        const stats = computeSprintStats();
        const score = Math.min(120, stats.passed);
        const campName =
            score >= 120 ? "LONGEVITY SUMMIT" :
            score >= 90 ? "ENDURANCE (90+)" :
            score >= 60 ? "STRENGTH (60+)" :
            score >= 30 ? "MOBILITY (30+)" : "BASE CAMP";

        const nextCamp = score >= 120 ? "DONE" : `${(Math.floor(score / 30) + 1) * 30 - score} pts`;

        document.getElementById("campBadge").textContent = campName;
        document.getElementById("climbPointsVal").textContent = `${score} / 120`;
        document.getElementById("climbRateVal").textContent = `${stats.rate}%`;
        document.getElementById("nextCampVal").textContent = nextCamp;

        drawMountainCanvas();

        const series = getReadinessSeries();
        const weeklyCardio = getWeeklyEnduranceMin(activeDate);
        const rehabRestDays = Object.values(state.days).filter((d) => d.mode === "Rest" || d.mode === "Rehab").length;

        document.getElementById("enduranceWeekVal").textContent = `${weeklyCardio}m`;
        document.getElementById("rehabRestVal").textContent = `${rehabRestDays}d`;

        const svg = document.getElementById("readinessChartSvg");
        const calBox = document.getElementById("calibrationBox");

        if (series.length === 0) {
            document.getElementById("rollingReadinessVal").textContent = "--";
            svg.innerHTML = `<text x="170" y="84" fill="#93b5a7" font-size="11.5" font-family="Space Mono, monospace" text-anchor="middle">Tap readiness (1–5) to plot 7-day trend</text>`;
            calBox.textContent = "Log at least 3 readiness ratings and 8 binary tests to activate automatic overreaching vs. progression diagnostics.";
            return;
        }

        const latest = series[series.length - 1];
        document.getElementById("rollingReadinessVal").textContent = `${latest.rolling.toFixed(1)}/5`;

        const padX = 18;
        const padY = 18;
        const plotW = 340 - padX * 2;
        const plotH = 160 - padY * 2;
        const toX = (i) => series.length === 1 ? 170 : padX + (i / (series.length - 1)) * plotW;
        const toY = (v) => padY + ((5 - v) / 4) * plotH;

        const warnY = toY(3.3).toFixed(1);
        const rawPath = series.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(p.readiness).toFixed(1)}`).join(" ");
        const rollPath = series.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(p.rolling).toFixed(1)}`).join(" ");
        const dots = series.map((p, i) =>
            `<circle cx="${toX(i).toFixed(1)}" cy="${toY(p.readiness).toFixed(1)}" r="3.5" fill="#38bdf8" opacity="0.8" />`
        ).join("");

        svg.innerHTML = `
            <line x1="${padX}" y1="${warnY}" x2="${340 - padX}" y2="${warnY}" stroke="#f43f5e" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.6" />
            <path d="${rawPath}" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.55" />
            ${dots}
            <path d="${rollPath}" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            <text x="10" y="14" fill="#93b5a7" font-size="9" font-family="Space Mono, monospace">5.0 Strong</text>
            <text x="10" y="152" fill="#93b5a7" font-size="9" font-family="Space Mono, monospace">1.0 Flared (Warn: 3.3)</text>
            <text x="330" y="14" fill="#34d399" font-size="9" font-family="Space Mono, monospace" text-anchor="end">7d Avg: ${latest.rolling.toFixed(1)}</text>
        `;

        // RLVR Calibration Diagnostic
        if (series.length >= 3 && stats.logged >= 8) {
            if (stats.rate >= 85 && latest.rolling < 3.3) {
                calBox.innerHTML =
                    `<strong>OVERREACHING ALERT:</strong> Your unit-test pass rate is high (${stats.rate}%), but 7-day Joint Readiness slipped to <strong>${latest.rolling.toFixed(1)} / 5</strong>. Swap your next heavy session to <strong>Rest</strong> or <strong>Rehab</strong> or trim volume 20% before a twinge becomes an injury.`;
            } else if (stats.rate < 75) {
                calBox.innerHTML =
                    `<strong>POLICY UPDATE NEEDED:</strong> Your daily pass rate is ${stats.rate}%. Keep weights steady&mdash;open the <strong>Policy</strong> tab and patch your #1 recurring failure trace first.`;
            } else if (stats.rate >= 85 && latest.rolling >= 4.0) {
                calBox.innerHTML =
                    `<strong>GREEN LIGHT TO PROGRESS:</strong> Pass rate is ${stats.rate}% and 7-day Readiness is strong (${latest.rolling.toFixed(1)} / 5). Safe to nudge one lever (+1% incline, +5 min rowing, or +2.5&ndash;5 lbs).`;
            } else {
                calBox.innerHTML =
                    `<strong>STEADY &amp; SUSTAINABLE:</strong> Pass rate is ${stats.rate}% with 7-day Readiness at ${latest.rolling.toFixed(1)} / 5. Keep honoring Mobility, Dead Hangs/Alexander reset, and your C1 sleep fuel cutoff.`;
            }
        } else {
            calBox.textContent = "Keep logging! After 3+ readiness ratings and 8+ binary tests, RLVR diagnoses overreaching vs. safe progression.";
        }
    }

    // --- RENDER: POLICY TAB ---
    function renderPolicy() {
        const counts = {};
        const modes = { Strength: 0, Endurance: 0, Rest: 0, Rehab: 0 };
        Object.values(state.days).forEach((d) => {
            if (d.mode && modes[d.mode] !== undefined) modes[d.mode]++;
            (d.traces || []).forEach((t) => {
                counts[t] = (counts[t] || 0) + 1;
            });
        });

        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const listEl = document.getElementById("traceBreakdownList");

        if (sorted.length === 0) {
            listEl.innerHTML = `<p class="helper-note" style="margin:0;">No failure traces tagged yet. Tag any 0 or joint flare on the Today tab to diagnose patterns here.</p>`;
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

        document.getElementById("modeSummaryStrip").innerHTML = `
            <span>Logged Days:</span>
            <span>Strength: <strong>${modes.Strength}</strong></span>
            <span>Endurance: <strong>${modes.Endurance}</strong></span>
            <span>Rest: <strong>${modes.Rest}</strong></span>
            <span>Rehab: <strong>${modes.Rehab}</strong></span>
        `;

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
    }

    // --- RENDER: 30-DAY SCOREBOARD & SETTINGS ---
    function renderLog() {
        const sprintDates = getSprintDates();
        const grid = document.getElementById("scoreboardGrid");
        grid.innerHTML = sprintDates.map((iso, idx) => {
            const d = state.days[iso];
            const tests = d ? d.tests : {};
            const mLetter = MODE_SHORT[d && d.mode ? d.mode : suggestedModeFor(iso)] || "S";
            const dots = ["mobility", "slot", "nopain", "sleepfuel"].map((k) => {
                const v = tests[k];
                const cls = v === 1 ? "p" : v === 0 ? "f" : "";
                return `<span class="dot ${cls}"></span>`;
            }).join("");
            const isActive = iso === activeDate ? "active-day" : "";
            return `
                <div class="day-cell ${isActive}" data-iso="${iso}">
                    <div class="day-num">D${idx + 1}<span class="mode-badge-mini">${mLetter}</span></div>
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
        document.getElementById("cfgStartDate").value = c.startDate;
        document.getElementById("cfgMobilityMin").value = c.mobilityMin;
        document.getElementById("cfgSessionMin").value = c.sessionMin;
        document.getElementById("cfgWeeklyEndurance").value = c.weeklyEnduranceMin;
        document.getElementById("cfgCaffeineCutoff").value = c.caffeineCutoff;
        document.getElementById("cfgAlcoholCutoff").value = c.alcoholCutoff;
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

    document.querySelectorAll("#modeSelector .mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const day = getDay(activeDate);
            day.mode = btn.dataset.mode;
            saveState();
            renderAll();
            showToast(`Slot set to ${day.mode}`);
        });
    });

    document.querySelectorAll("#readinessRow .readiness-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const val = Number(btn.dataset.val);
            const day = getDay(activeDate);
            day.readiness = day.readiness === val ? null : val;
            saveState();
            renderAll();
        });
    });

    document.getElementById("goodEnoughBtn").addEventListener("click", () => {
        const day = getDay(activeDate);
        day.goodEnough = !day.goodEnough;
        saveState();
        renderToday();
        showToast(day.goodEnough ? "Good Enough mode on — 15m floor" : "Standard floor restored");
    });

    document.getElementById("oneMoveInput").addEventListener("input", (e) => {
        const day = getDay(activeDate);
        day.oneMove = e.target.value;
        saveState();
    });

    document.getElementById("shareCheckInBtn").addEventListener("click", () => {
        const day = getDay(activeDate);
        day.sharedPublic = true;
        saveState();
        renderToday();
        const dayIdx = Math.max(1, Math.min(30, daysBetween(state.config.startDate, activeDate) + 1));
        const passCount = ["mobility", "slot", "nopain", "sleepfuel"].filter((k) => day.tests[k] === 1).length;
        const stats = computeSprintStats();
        const parts = [
            `FitStride Day ${dayIdx}`,
            `${passCount}/4 (${day.mode}${day.goodEnough ? " · Good Enough" : ""})`
        ];
        if (day.oneMove && day.oneMove.trim()) {
            parts.push(`1 Move: ${day.oneMove.trim()}`);
        }
        parts.push(`${stats.passed}/120`);
        const msg = parts.join(" • ");
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(msg).then(() => {
                showToast("Check-in copied — drop it in your text/group thread");
            }).catch(() => showToast(msg));
        } else {
            showToast("Check-in logged");
        }
    });

    document.getElementById("saveEnduranceBtn").addEventListener("click", () => {
        const val = parseInt(document.getElementById("enduranceMinInput").value, 10);
        const day = getDay(activeDate);
        day.enduranceMin = isNaN(val) ? null : val;
        saveState();
        renderAll();
        showToast("Endurance minutes saved");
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
        state.config = {
            startDate: document.getElementById("cfgStartDate").value || todayISO(),
            mobilityMin: parseInt(document.getElementById("cfgMobilityMin").value, 10) || 10,
            sessionMin: parseInt(document.getElementById("cfgSessionMin").value, 10) || 30,
            weeklyEnduranceMin: parseInt(document.getElementById("cfgWeeklyEndurance").value, 10) || 90,
            caffeineCutoff: document.getElementById("cfgCaffeineCutoff").value.trim() || "2:00 PM",
            alcoholCutoff: document.getElementById("cfgAlcoholCutoff").value.trim() || "7:30 PM"
        };
        saveState();
        renderAll();
        showToast("Calibration updated");
    });

    document.getElementById("exportDataBtn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `fitstride_rlvr_backup_${todayISO()}.json`;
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
        if (!confirm("Reset all FitStride 30-day RLVR logs and start fresh?")) return;
        state = defaultState();
        saveState();
        activeDate = todayISO();
        renderAll();
        showToast("Sprint reset");
    });

    mountainImg.onload = () => drawMountainCanvas();
    renderAll();
})();
