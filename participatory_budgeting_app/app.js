document.addEventListener('DOMContentLoaded', () => {
    const citySelect = document.getElementById('citySelect');
    const resetCityBtn = document.getElementById('resetCityBtn');
    const totalBudgetDisplay = document.getElementById('totalBudgetDisplay');
    const mandatedDisplay = document.getElementById('mandatedDisplay');
    const balanceTracker = document.getElementById('balanceTracker');
    const balanceBox = document.getElementById('balanceBox');

    const slidersContainer = document.getElementById('slidersContainer');
    const mandatedList = document.getElementById('mandatedList');

    const STORAGE_KEY = 'pb_ventura_state_v1';
    const baselineData = JSON.parse(JSON.stringify(budgetData));
    const workingData = JSON.parse(JSON.stringify(budgetData));

    const loadSavedState = () => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return;
            for (const [city, cats] of Object.entries(parsed)) {
                if (!workingData[city] || !cats || typeof cats !== 'object') continue;
                for (const [cat, val] of Object.entries(cats)) {
                    if (workingData[city].discretionary[cat] && typeof val === 'number') {
                        workingData[city].discretionary[cat].current = val;
                    }
                }
            }
        } catch (err) {
            // Ignore malformed or restricted storage
        }
    };

    const saveWorkingState = () => {
        try {
            const snapshot = {};
            for (const [city, data] of Object.entries(workingData)) {
                snapshot[city] = {};
                for (const [cat, details] of Object.entries(data.discretionary)) {
                    snapshot[city][cat] = details.current;
                }
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
        } catch (err) {
            // Ignore storage quota errors
        }
    };

    let budgetChart = null;
    let currentCity = citySelect.value;
    let initialDiscretionaryTotal = 0;

    // Format number as currency
    const formatCurrency = (num) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
    };

    const formatDelta = (delta) => {
        if (delta === 0) return '';
        const sign = delta > 0 ? '+' : '-';
        const abs = Math.abs(delta);
        const short = abs >= 1000000
            ? '$' + (abs / 1000000).toFixed(abs % 1000000 === 0 ? 0 : 1) + 'M'
            : '$' + Math.round(abs / 1000) + 'K';
        return `${sign}${short}`;
    };

    const getCurrentDifference = () => {
        let currentDiscretionaryTotal = 0;
        for (const details of Object.values(workingData[currentCity].discretionary)) {
            currentDiscretionaryTotal += details.current;
        }
        return initialDiscretionaryTotal - currentDiscretionaryTotal;
    };

    const loadCityData = (cityName) => {
        currentCity = cityName;
        const base = baselineData[cityName];
        const data = workingData[cityName];

        // Calculate baseline totals strictly from immutable baselineData
        let mandatedTotal = 0;
        for (const value of Object.values(base.mandated)) {
            mandatedTotal += value;
        }

        initialDiscretionaryTotal = 0;
        for (const details of Object.values(base.discretionary)) {
            initialDiscretionaryTotal += details.current;
        }

        // Update summary displays
        totalBudgetDisplay.textContent = formatCurrency(base.totalBudget);
        mandatedDisplay.textContent = formatCurrency(mandatedTotal);

        renderMandatedList(base.mandated);
        renderSliders(data.discretionary, base.discretionary);
        updateBalance();
        renderChart(true);
    };

    const renderMandatedList = (mandatedData) => {
        mandatedList.innerHTML = '';
        for (const [name, amount] of Object.entries(mandatedData)) {
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="mandated-item-name">${name}</span>
                <span class="mandated-item-value">${formatCurrency(amount)}</span>
            `;
            mandatedList.appendChild(li);
        }
    };

    const renderSliders = (discretionaryData, baselineDiscretionary) => {
        slidersContainer.innerHTML = '';

        for (const [name, details] of Object.entries(discretionaryData)) {
            const group = document.createElement('div');
            group.className = 'slider-group';

            const safeId = name.replace(/[^a-zA-Z0-9]/g, '-');
            const baseVal = baselineDiscretionary[name].current;
            const deltaText = formatDelta(details.current - baseVal);

            group.innerHTML = `
                <div class="slider-header">
                    <label class="slider-label" for="slider-${safeId}">${name}</label>
                    <span class="slider-value-wrap">
                        <span class="slider-delta" id="delta-${safeId}">${deltaText}</span>
                        <span class="slider-value" id="val-${safeId}">${formatCurrency(details.current)}</span>
                    </span>
                </div>
                <input type="range"
                       id="slider-${safeId}"
                       data-category="${name}"
                       min="${details.min}"
                       max="${details.max}"
                       step="100000"
                       value="${details.current}">
            `;

            slidersContainer.appendChild(group);

            // Add event listener
            const slider = group.querySelector('input');
            slider.addEventListener('input', (e) => {
                const newValue = parseInt(e.target.value, 10);
                workingData[currentCity].discretionary[name].current = newValue;
                saveWorkingState();
                document.getElementById(`val-${safeId}`).textContent = formatCurrency(newValue);
                document.getElementById(`delta-${safeId}`).textContent = formatDelta(newValue - baseVal);
                updateBalance();
                renderChart(false);
            });
        }
    };

    const updateBalance = () => {
        const difference = getCurrentDifference();

        balanceBox.classList.remove('deficit', 'surplus');

        if (difference < 0) {
            balanceTracker.textContent = formatCurrency(difference) + " (Deficit)";
            balanceBox.classList.add('deficit');
        } else if (difference > 0) {
            balanceTracker.textContent = "+" + formatCurrency(difference) + " (Surplus)";
            balanceBox.classList.add('surplus');
        } else {
            balanceTracker.textContent = "$0";
        }
    };

    const buildChartDataset = () => {
        const data = workingData[currentCity];
        const base = baselineData[currentCity];
        const labels = [];
        const chartValues = [];
        const backgroundColors = [];

        const discColors = ['#3b82f6', '#0ea5e9', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899'];
        let colorIndex = 0;

        for (const [name, details] of Object.entries(data.discretionary)) {
            labels.push(name);
            chartValues.push(details.current);
            backgroundColors.push(discColors[colorIndex % discColors.length]);
            colorIndex++;
        }

        const difference = getCurrentDifference();
        if (difference > 0) {
            labels.push('Unallocated Surplus');
            chartValues.push(difference);
            backgroundColors.push('#059669');
        }

        const mandatedColors = ['#dc2626', '#b91c1c', '#e11d48', '#991b1b', '#f43f5e'];
        let mandatedIdx = 0;
        for (const [name, amount] of Object.entries(base.mandated)) {
            labels.push(`[Locked] ${name}`);
            chartValues.push(amount);
            backgroundColors.push(mandatedColors[mandatedIdx % mandatedColors.length]);
            mandatedIdx++;
        }

        return { labels, chartValues, backgroundColors };
    };

    const renderChart = (forceRecreate = false) => {
        const { labels, chartValues, backgroundColors } = buildChartDataset();
        const legendPos = window.innerWidth < 768 ? 'bottom' : 'right';

        if (budgetChart && !forceRecreate) {
            budgetChart.data.labels = labels;
            budgetChart.data.datasets[0].data = chartValues;
            budgetChart.data.datasets[0].backgroundColor = backgroundColors;
            budgetChart.options.plugins.legend.position = legendPos;
            budgetChart.update('none');
            return;
        }

        const ctx = document.getElementById('budgetChart').getContext('2d');
        if (budgetChart) {
            budgetChart.destroy();
        }

        budgetChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: chartValues,
                    backgroundColor: backgroundColors,
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: legendPos,
                        labels: {
                            font: { family: 'Inter', size: 12 },
                            usePointStyle: true,
                            padding: 16
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.raw !== null) {
                                    label += formatCurrency(context.raw);
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        });
    };

    // Initialization
    loadSavedState();

    citySelect.addEventListener('change', (e) => {
        loadCityData(e.target.value);
    });

    if (resetCityBtn) {
        resetCityBtn.addEventListener('click', () => {
            workingData[currentCity] = JSON.parse(JSON.stringify(baselineData[currentCity]));
            saveWorkingState();
            loadCityData(currentCity);
        });
    }

    window.addEventListener('resize', () => {
        if (budgetChart) {
            const nextPos = window.innerWidth < 768 ? 'bottom' : 'right';
            if (budgetChart.options.plugins.legend.position !== nextPos) {
                budgetChart.options.plugins.legend.position = nextPos;
                budgetChart.update('none');
            }
        }
    });

    // Load initial city
    loadCityData(citySelect.value);
});
