/* NeuroStride RLVR — Mobile Companion Engine */
(function () {
    const STORAGE_KEY = "neurostride_rlvr_v1";

    const FAILURE_TAGS = [
        "Late-Night Snack",
        "Restaurant / Unlogged",
        "Busy Teaching Day",
        "Poor Sleep (<7h)",
        "Social Event",
        "Stress / Fatigue",
        "Skipped Meal -> Binge",
        "Travel / Schedule"
    ];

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

    function defaultState() {
        return {
            config: {
                startDate: todayISO(),
                startWeight: 191.0,
                goalLoss: 10.0,
                calories: 2000,
                protein: 140,
                steps: 8000,
                cutoff: "8:00 PM"
            },
            days: {},
            patches: [
                { id: "p1", text: "Brush teeth at 8:00 PM sharp to lock Kitchen-Closed verifier." },
                { id: "p2", text: "Pre-log dinner in calorie tracker by 2:00 PM on restaurant nights." }
            ],
            lastCelebratedCamp: 0,
            migratedProtein140: true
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
            const merged = {
                ...defaultState(),
                ...parsed,
                config: { ...defaultState().config, ...(parsed.config || {}) },
                days: parsed.days || {},
                patches: parsed.patches || defaultState().patches
            };
            if (!parsed.migratedProtein140 && merged.config.protein === 170) {
                merged.config.protein = 140;
                merged.migratedProtein140 = true;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            }
            return merged;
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
                tests: { calories: null, protein: null, steps: null, cutoff: null },
                weight: null,
                guards: { standardized: false, measured: false, sleep: false, lifting: false },
                traces: [],
                note: ""
            };
        }
        return state.days[iso];
    }

    function showToast(msg) {
        const el = document.getElementById("toast");
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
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
            ["calories", "protein", "steps", "cutoff"].forEach((k) => {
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

    function getWeightSeries() {
        const entries = Object.keys(state.days)
            .sort()
            .filter((iso) => typeof state.days[iso].weight === "number" && !isNaN(state.days[iso].weight))
            .map((iso) => ({ iso, weight: state.days[iso].weight }));

        // Compute 7-day rolling average for each point
        return entries.map((pt, idx) => {
            const window = entries.slice(Math.max(0, idx - 6), idx + 1);
            const avg = window.reduce((s, x) => s + x.weight, 0) / window.length;
            return { ...pt, rolling: avg };
        });
    }

    // --- RENDER: HEADER & TODAY ---
    function renderHeader() {
        const stats = computeSprintStats();
        const dayIdx = daysBetween(state.config.startDate, activeDate) + 1;
        const clampedDay = Math.max(1, Math.min(30, dayIdx));
        document.getElementById("sprintSubtitle").textContent =
            `Day ${clampedDay} of 30 • Companion RLVR Verifier`;
        document.getElementById("headerScorePill").textContent = `${stats.passed} / 120`;
    }

    function renderToday() {
        const day = getDay(activeDate);
        document.getElementById("activeDateLabel").textContent = formatDateHuman(activeDate);

        const tests = day.tests;
        const passCount = ["calories", "protein", "steps", "cutoff"].filter((k) => tests[k] === 1).length;
        const failCount = ["calories", "protein", "steps", "cutoff"].filter((k) => tests[k] === 0).length;
        document.getElementById("dayScoreTag").textContent = `${passCount} / 4 VERIFIED` + (failCount > 0 ? ` • ${failCount} FAILED` : "");

        const cfg = state.config;
        const defs = [
            {
                key: "calories",
                title: "1. Calorie Ceiling",
                rule: `All food logged & ≤ ${cfg.calories} kcal in your tracker`
            },
            {
                key: "protein",
                title: "2. Protein Floor",
                rule: `Hit ≥ ${cfg.protein}g protein to protect muscle & satiety`
            },
            {
                key: "steps",
                title: "3. Movement Verifier",
                rule: `Hit ≥ ${Number(cfg.steps).toLocaleString()} steps (watch/phone verified)`
            },
            {
                key: "cutoff",
                title: "4. Kitchen Closed",
                rule: `Zero calories consumed after ${cfg.cutoff}`
            }
        ];

        const listEl = document.getElementById("verifierList");
        listEl.innerHTML = defs.map((item) => {
            const val = tests[item.key];
            const cls = val === 1 ? "pass" : val === 0 ? "fail" : "";
            return `
                <div class="verifier-item ${cls}">
                    <div class="verifier-info">
                        <div class="verifier-title">${item.title}</div>
                        <div class="verifier-rule">${item.rule}</div>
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

        // Weight & Guardrails
        document.getElementById("morningWeightInput").value = day.weight !== null ? day.weight : "";
        document.getElementById("guardStandardized").checked = !!day.guards.standardized;
        document.getElementById("guardMeasured").checked = !!day.guards.measured;
        document.getElementById("guardSleep").checked = !!day.guards.sleep;
        document.getElementById("guardLifting").checked = !!day.guards.lifting;

        const series = getWeightSeries();
        const miniEl = document.getElementById("rollingMiniSummary");
        if (series.length > 0) {
            const latest = series[series.length - 1];
            const delta = latest.rolling - state.config.startWeight;
            const sign = delta > 0 ? "+" : "";
            miniEl.innerHTML = `7-Day Rolling Avg: <strong>${latest.rolling.toFixed(1)} lbs</strong> (${sign}${delta.toFixed(1)} lbs vs start)`;
        } else {
            miniEl.innerHTML = `7-Day Rolling Avg: <strong>--</strong> &bull; Weigh in after bathroom, before food/water.`;
        }

        // Failure Tags
        const tagGrid = document.getElementById("failureTagGrid");
        tagGrid.innerHTML = FAILURE_TAGS.map((tag) => {
            const sel = day.traces.includes(tag) ? "selected" : "";
            return `<button type="button" class="trace-tag ${sel}" data-tag="${tag}">${tag}</button>`;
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

    // --- MOUNTAIN ASCENT CANVAS (120-STEP PATH FROM ORIGINAL NEUROSTRIDE) ---
    const WAYPOINTS = [
        { x: 0.15, y: 0.85, label: "BASE" },
        { x: 0.85, y: 0.65, label: "CAMP 1" },
        { x: 0.45, y: 0.50, label: "CAMP 2" },
        { x: 0.80, y: 0.35, label: "CAMP 3" },
        { x: 0.35, y: 0.15, label: "SUMMIT" }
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
                showToast(`CAMP REACHED! ${c} / 120 RLVR Points!`);
                spawnConfetti(c);
            }
        }
    }

    function spawnConfetti(score) {
        const canvas = document.getElementById("mountainCanvas");
        const pt = getPathPoint(score);
        const ox = pt.x * canvas.width;
        const oy = pt.y * canvas.height;
        const colors = ["#bdf000", "#38bdf8", "#f59e0b", "#ffffff", "#fb7185"];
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

        // Background
        if (mountainImg.complete && mountainImg.naturalWidth > 0) {
            ctx.drawImage(mountainImg, 0, 0, w, h);
            ctx.fillStyle = "rgba(8, 12, 18, 0.42)";
            ctx.fillRect(0, 0, w, h);
        } else {
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, "#0f172a");
            grad.addColorStop(1, "#1e293b");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
        }

        const stats = computeSprintStats();
        const score = Math.min(120, stats.passed);

        // Dashed full route
        ctx.save();
        ctx.beginPath();
        WAYPOINTS.forEach((wp, i) => {
            if (i === 0) ctx.moveTo(wp.x * w, wp.y * h);
            else ctx.lineTo(wp.x * w, wp.y * h);
        });
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        ctx.stroke();
        ctx.restore();

        // Completed acid-lime route
        if (score > 0) {
            ctx.save();
            ctx.beginPath();
            for (let s = 0; s <= score; s++) {
                const pt = getPathPoint(s);
                if (s === 0) ctx.moveTo(pt.x * w, pt.y * h);
                else ctx.lineTo(pt.x * w, pt.y * h);
            }
            ctx.strokeStyle = "#bdf000";
            ctx.lineWidth = 6;
            ctx.lineCap = "round";
            ctx.stroke();
            ctx.restore();
        }

        // Waypoint Camp Markers
        WAYPOINTS.forEach((wp, idx) => {
            const campPts = idx * 30;
            const reached = score >= campPts;
            const px = wp.x * w;
            const py = wp.y * h;

            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fillStyle = reached ? "#bdf000" : "#1e293b";
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#ffffff";
            ctx.stroke();

            ctx.font = "bold 16px 'Space Mono', monospace";
            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "center";
            ctx.fillText(wp.label, px, py - 18);
        });

        // Current Climber Pin
        const cur = getPathPoint(score);
        const cx = cur.x * w;
        const cy = cur.y * h;

        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(189, 240, 0, 0.32)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#bdf000";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#0b0f14";
        ctx.stroke();

        // Confetti Particles
        confetti.forEach((p) => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, 6, 6);
        });
    }

    function renderClimb() {
        const stats = computeSprintStats();
        const score = Math.min(120, stats.passed);
        const campName =
            score >= 120 ? "SUMMIT REACHED" :
            score >= 90 ? "CAMP 3 (90+)" :
            score >= 60 ? "CAMP 2 (60+)" :
            score >= 30 ? "CAMP 1 (30+)" : "BASE CAMP";

        const nextCamp = score >= 120 ? "DONE" : `${(Math.floor(score / 30) + 1) * 30 - score} pts`;

        document.getElementById("campBadge").textContent = campName;
        document.getElementById("climbPointsVal").textContent = `${score} / 120`;
        document.getElementById("climbRateVal").textContent = `${stats.rate}%`;
        document.getElementById("nextCampVal").textContent = nextCamp;

        drawMountainCanvas();

        // Outer-Loop Weight Chart & Calibration
        const series = getWeightSeries();
        document.getElementById("sprintGoalVal").textContent = `-${Number(state.config.goalLoss).toFixed(1)} lbs`;

        const svg = document.getElementById("weightChartSvg");
        const calBox = document.getElementById("calibrationBox");

        if (series.length === 0) {
            document.getElementById("rollingAvgVal").textContent = "--";
            document.getElementById("deltaStartVal").textContent = "--";
            svg.innerHTML = `<text x="170" y="80" fill="#64748b" font-size="12" font-family="Space Mono, monospace" text-anchor="middle">Log morning weights to plot 7-day rolling trend</text>`;
            calBox.textContent = "Log at least 3 days of binary tests and morning weights to activate automatic RLVR calibration diagnostics.";
            return;
        }

        const latest = series[series.length - 1];
        const delta = latest.rolling - state.config.startWeight;
        document.getElementById("rollingAvgVal").textContent = `${latest.rolling.toFixed(1)}`;
        document.getElementById("deltaStartVal").textContent = `${delta > 0 ? "+" : ""}${delta.toFixed(1)} lbs`;

        // Plot SVG
        const allVals = series.flatMap((p) => [p.weight, p.rolling]);
        const minV = Math.min(...allVals) - 1;
        const maxV = Math.max(...allVals) + 1;
        const padX = 16;
        const padY = 16;
        const plotW = 340 - padX * 2;
        const plotH = 150 - padY * 2;

        const toX = (i) => series.length === 1 ? 170 : padX + (i / (series.length - 1)) * plotW;
        const toY = (v) => padY + ((maxV - v) / (maxV - minV || 1)) * plotH;

        const rawPath = series.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(p.weight).toFixed(1)}`).join(" ");
        const rollPath = series.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(p.rolling).toFixed(1)}`).join(" ");

        const dots = series.map((p, i) =>
            `<circle cx="${toX(i).toFixed(1)}" cy="${toY(p.weight).toFixed(1)}" r="3" fill="#38bdf8" opacity="0.65" />`
        ).join("");

        svg.innerHTML = `
            <path d="${rawPath}" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.55" />
            ${dots}
            <path d="${rollPath}" fill="none" stroke="#bdf000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            <text x="10" y="14" fill="#94a3b8" font-size="9" font-family="Space Mono, monospace">${maxV.toFixed(1)} lb</text>
            <text x="10" y="144" fill="#94a3b8" font-size="9" font-family="Space Mono, monospace">${minV.toFixed(1)} lb</text>
            <text x="330" y="14" fill="#bdf000" font-size="9" font-family="Space Mono, monospace" text-anchor="end">7d Avg: ${latest.rolling.toFixed(1)}</text>
        `;

        // RLVR Calibration Diagnostic
        if (series.length >= 3 && stats.logged >= 8) {
            if (stats.rate >= 85 && delta > -0.5) {
                calBox.innerHTML = `<strong>CALIBRATION ALERT:</strong> Your daily pass rate is strong (${stats.rate}%), but your 7-day rolling average is flat (${delta.toFixed(1)} lbs). Either unmeasured calories are leaking in, or your calorie ceiling (${state.config.calories} kcal) should be trimmed by 150 kcal.`;
            } else if (stats.rate < 75) {
                calBox.innerHTML = `<strong>POLICY UPDATE NEEDED:</strong> Your daily pass rate is ${stats.rate}%. Don't lower your calorie ceiling yet—open the <strong>Policy</strong> tab and patch your #1 recurring failure trace first.`;
            } else {
                calBox.innerHTML = `<strong>ON TRACK:</strong> Daily pass rate is ${stats.rate}% and your 7-day rolling average is down ${Math.abs(delta).toFixed(1)} lbs. Keep running the current policy.`;
            }
        } else {
            calBox.textContent = `Keep logging! After 3+ weigh-ins and 8+ binary tests, RLVR will automatically diagnose whether to patch habits or recalibrate calories.`;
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
            listEl.innerHTML = `<p class="helper-note" style="margin:0;">No failure traces tagged yet. When a unit test fails (0), tag the cause on the Today tab to see patterns here.</p>`;
        } else {
            const maxC = sorted[0][1];
            listEl.innerHTML = sorted.map(([tag, count]) => `
                <div class="trace-bar-row">
                    <div class="trace-bar-top">
                        <span>${tag}</span>
                        <span style="font-family:var(--font-mono);color:#fca5a5;">${count}x</span>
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
                <span>${p.text}</span>
                <button type="button" class="patch-del" data-id="${p.id}" aria-label="Remove patch">&times;</button>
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
            const dots = ["calories", "protein", "steps", "cutoff"].map((k) => {
                const v = tests[k];
                const cls = v === 1 ? "p" : v === 0 ? "f" : "";
                return `<span class="dot ${cls}"></span>`;
            }).join("");
            const isActive = iso === activeDate ? "active-day" : "";
            return `
                <div class="day-cell ${isActive}" data-iso="${iso}">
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

        // Populate settings
        const c = state.config;
        document.getElementById("cfgStartDate").value = c.startDate;
        document.getElementById("cfgStartWeight").value = c.startWeight;
        document.getElementById("cfgGoalLoss").value = c.goalLoss;
        document.getElementById("cfgCalories").value = c.calories;
        document.getElementById("cfgProtein").value = c.protein;
        document.getElementById("cfgSteps").value = c.steps;
        document.getElementById("cfgCutoff").value = c.cutoff;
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

    document.getElementById("saveWeightBtn").addEventListener("click", () => {
        const val = parseFloat(document.getElementById("morningWeightInput").value);
        const day = getDay(activeDate);
        day.weight = isNaN(val) ? null : val;
        saveState();
        renderAll();
        showToast("Morning weight saved");
    });

    ["guardStandardized", "guardMeasured", "guardSleep", "guardLifting"].forEach((id) => {
        const map = {
            guardStandardized: "standardized",
            guardMeasured: "measured",
            guardSleep: "sleep",
            guardLifting: "lifting"
        };
        document.getElementById(id).addEventListener("change", (e) => {
            const day = getDay(activeDate);
            day.guards[map[id]] = e.target.checked;
            saveState();
        });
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
            startWeight: parseFloat(document.getElementById("cfgStartWeight").value) || 191.0,
            goalLoss: parseFloat(document.getElementById("cfgGoalLoss").value) || 10.0,
            calories: parseInt(document.getElementById("cfgCalories").value, 10) || 2000,
            protein: parseInt(document.getElementById("cfgProtein").value, 10) || 140,
            steps: parseInt(document.getElementById("cfgSteps").value, 10) || 8000,
            cutoff: document.getElementById("cfgCutoff").value.trim() || "8:00 PM"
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
        a.download = `neurostride_rlvr_backup_${todayISO()}.json`;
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
                state = { ...defaultState(), ...imported };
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
        if (!confirm("Reset all 30-day RLVR logs and start fresh?")) return;
        state = defaultState();
        saveState();
        activeDate = todayISO();
        renderAll();
        showToast("Sprint reset");
    });

    mountainImg.onload = () => drawMountainCanvas();
    renderAll();
})();
