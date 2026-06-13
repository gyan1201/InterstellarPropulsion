import * as echarts from 'echarts';

// Initialize starfield
function createStarfield() {
    const starfield = document.getElementById('starfield');
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        starfield.appendChild(star);
    }
}

// Initialize all charts
function initCharts() {
    // Evolution Timeline Chart
    const evolutionChart = echarts.init(document.getElementById('evolutionChart'));
    evolutionChart.setOption({
        backgroundColor: 'transparent',
        title: {
            text: 'Propulsion Technology Evolution (2020-2200)',
            left: 'center',
            textStyle: {
                color: '#00d4ff',
                fontSize: 18,
                fontFamily: 'Orbitron'
            }
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(10, 14, 26, 0.9)',
            borderColor: '#00d4ff',
            textStyle: { color: '#fff' }
        },
        legend: {
            data: ['Max Speed (×c)', 'Range (LY)', 'Colonization Potential (%)'],
            top: 40,
            textStyle: { color: '#fff' }
        },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['2020s', '2040s', '2070s', '2100s', '2150s', '2200s'],
            axisLine: { lineStyle: { color: '#00d4ff' } },
            axisLabel: { color: '#fff' }
        },
        yAxis: [
            {
                type: 'log',
                name: 'Speed & Range',
                axisLine: { lineStyle: { color: '#7b2fff' } },
                axisLabel: { color: '#fff' }
            },
            {
                type: 'value',
                name: 'Potential %',
                max: 100,
                axisLine: { lineStyle: { color: '#ffd700' } },
                axisLabel: { color: '#fff' }
            }
        ],
        series: [
            {
                name: 'Max Speed (×c)',
                type: 'line',
                data: [0.00006, 0.1, 0.8, 5, 100, 1000],
                smooth: true,
                lineStyle: { color: '#00d4ff', width: 3 },
                itemStyle: { color: '#00d4ff' },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(0, 212, 255, 0.5)' },
                            { offset: 1, color: 'rgba(0, 212, 255, 0.1)' }
                        ]
                    }
                }
            },
            {
                name: 'Range (LY)',
                type: 'line',
                data: [0.0001, 5, 50, 500, 10000, 100000],
                smooth: true,
                lineStyle: { color: '#7b2fff', width: 3 },
                itemStyle: { color: '#7b2fff' }
            },
            {
                name: 'Colonization Potential (%)',
                type: 'line',
                yAxisIndex: 1,
                data: [0, 1, 5, 15, 45, 100],
                smooth: true,
                lineStyle: { color: '#ffd700', width: 3 },
                itemStyle: { color: '#ffd700' }
            }
        ]
    });

    // AI Subsystem Chart
    const subsystemChart = echarts.init(document.getElementById('subsystemChart'));
    subsystemChart.setOption({
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(10, 14, 26, 0.9)',
            borderColor: '#00d4ff',
            textStyle: { color: '#fff' }
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            textStyle: { color: '#fff' }
        },
        series: [
            {
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#0a0e1a',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    color: '#fff',
                    formatter: '{b}: {d}%'
                },
                emphasis: { label: { show: true, fontSize: 16, fontWeight: 'bold' } },
                data: [
                    { value: 28, name: 'Quantum Field Modeler', itemStyle: { color: '#00d4ff' } },
                    { value: 22, name: 'Spacetime Navigator', itemStyle: { color: '#7b2fff' } },
                    { value: 20, name: 'Dark Energy Harvester', itemStyle: { color: '#ffd700' } },
                    { value: 15, name: 'Neural Bubble Stabilizer', itemStyle: { color: '#00ff88' } },
                    { value: 8, name: 'Crew Safety Monitor', itemStyle: { color: '#ff00ff' } },
                    { value: 7, name: 'Galactic Cartographer', itemStyle: { color: '#ff6600' } }
                ]
            }
        ]
    });

    // Speed Progression Chart
    const speedChart = echarts.init(document.getElementById('speedChart'));
    speedChart.setOption({
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(10, 14, 26, 0.9)',
            borderColor: '#00d4ff',
            textStyle: { color: '#fff' },
            axisPointer: { type: 'shadow' }
        },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Chemical', 'Fusion', 'Antimatter', 'Warp Gen-I', 'Warp Gen-II', 'InterstellarPropulsion'],
            axisLine: { lineStyle: { color: '#00d4ff' } },
            axisLabel: { color: '#fff', rotate: 30 }
        },
        yAxis: {
            type: 'log',
            name: 'Speed (× Speed of Light)',
            axisLine: { lineStyle: { color: '#7b2fff' } },
            axisLabel: { color: '#fff' }
        },
        series: [
            {
                type: 'bar',
                data: [
                    { value: 0.00006, itemStyle: { color: '#666' } },
                    { value: 0.1, itemStyle: { color: '#888' } },
                    { value: 0.8, itemStyle: { color: '#aaa' } },
                    { value: 5, itemStyle: { color: '#00d4ff' } },
                    { value: 100, itemStyle: { color: '#7b2fff' } },
                    { value: 1000, itemStyle: { color: '#ffd700' } }
                ],
                barWidth: '60%',
                label: { show: true, position: 'top', color: '#fff', formatter: '{c}×' }
            }
        ]
    });

    // Galaxy Exploration Map
    const galaxyChart = echarts.init(document.getElementById('galaxyChart'));
    galaxyChart.setOption({
        backgroundColor: 'transparent',
        title: {
            text: 'Priority Star Systems & Travel Times',
            left: 'center',
            textStyle: { color: '#00d4ff', fontSize: 18, fontFamily: 'Orbitron' }
        },
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(10, 14, 26, 0.9)',
            borderColor: '#00d4ff',
            textStyle: { color: '#fff' },
            formatter: function(params) {
                return `<strong>${params.data[3]}</strong><br/>
                        Distance: ${params.data[0]} LY<br/>
                        Habitable Planets: ${params.data[1]}<br/>
                        Travel Time: ${params.data[2]} days<br/>
                        Priority: ${params.data[4]}`;
            }
        },
        grid: { left: '10%', right: '10%', bottom: '10%', containLabel: true },
        xAxis: {
            name: 'Distance (Light Years)',
            nameTextStyle: { color: '#00d4ff' },
            axisLine: { lineStyle: { color: '#00d4ff' } },
            axisLabel: { color: '#fff' },
            scale: true
        },
        yAxis: {
            name: 'Habitable Planets',
            nameTextStyle: { color: '#00d4ff' },
            axisLine: { lineStyle: { color: '#00d4ff' } },
            axisLabel: { color: '#fff' },
            scale: true
        },
        series: [
            {
                type: 'scatter',
                symbolSize: function(data) { return data[2] * 2 + 10; },
                itemStyle: {
                    color: function(params) {
                        const priority = params.data[4];
                        if (priority === 'Critical') return '#ff0000';
                        if (priority === 'High') return '#ffd700';
                        if (priority === 'Medium') return '#00d4ff';
                        return '#7b2fff';
                    },
                    opacity: 0.8
                },
                data: [
                    [4.37, 1, 2, 'Alpha Centauri', 'Critical'],
                    [5.96, 0, 3, "Barnard's Star", 'Research'],
                    [11.9, 3, 4, 'Tau Ceti', 'Critical'],
                    [1400, 2, 512, 'Kepler-452', 'High'],
                    [39, 7, 14, 'Trappist-1', 'Critical'],
                    [23.6, 3, 9, 'Gliese 667C', 'High'],
                    [42, 1, 15, 'HD 40307g', 'Medium'],
                    [1200, 1, 438, 'Kepler-62f', 'Medium'],
                    [23.6, 2, 9, 'GJ 667Cc', 'High'],
                    [40.3, 1, 15, '55 Cancri', 'Low']
                ]
            }
        ]
    });

    // Colonization Chart
    const colonizationChart = echarts.init(document.getElementById('colonizationChart'));
    colonizationChart.setOption({
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(10, 14, 26, 0.9)',
            borderColor: '#00d4ff',
            textStyle: { color: '#fff' }
        },
        legend: {
            data: ['Star Systems', 'Population (Billions)', 'Warp Vessels (K)', 'Galaxy Explored (%)'],
            top: 30,
            textStyle: { color: '#fff' }
        },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['2050', '2100', '2150', '2200'],
            axisLine: { lineStyle: { color: '#00d4ff' } },
            axisLabel: { color: '#fff' }
        },
        yAxis: [
            {
                type: 'value',
                name: 'Systems & Population',
                axisLine: { lineStyle: { color: '#7b2fff' } },
                axisLabel: { color: '#fff' }
            },
            {
                type: 'value',
                name: 'Vessels & Exploration',
                axisLine: { lineStyle: { color: '#ffd700' } },
                axisLabel: { color: '#fff' }
            }
        ],
        series: [
            { name: 'Star Systems', type: 'bar', data: [0, 3, 47, 840], itemStyle: { color: '#00d4ff' } },
            { name: 'Population (Billions)', type: 'bar', data: [0, 0.5, 12, 180], itemStyle: { color: '#7b2fff' } },
            { name: 'Warp Vessels (K)', type: 'line', yAxisIndex: 1, data: [0, 0.1, 8, 650], lineStyle: { color: '#ffd700', width: 3 }, itemStyle: { color: '#ffd700' } },
            { name: 'Galaxy Explored (%)', type: 'line', yAxisIndex: 1, data: [0.001, 0.5, 12, 68], lineStyle: { color: '#00ff88', width: 3 }, itemStyle: { color: '#00ff88' } }
        ]
    });

    // Energy Requirements Chart
    const energyChart = echarts.init(document.getElementById('energyChart'));
    energyChart.setOption({
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(10, 14, 26, 0.9)',
            borderColor: '#00d4ff',
            textStyle: { color: '#fff' },
            axisPointer: { type: 'shadow' }
        },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Original Alcubierre', 'Van Den Broeck', 'Krasnikov', 'Harold White', 'Bobrick-Martire', 'InterstellarPropulsion AI'],
            axisLine: { lineStyle: { color: '#00d4ff' } },
            axisLabel: { color: '#fff', rotate: 30, fontSize: 10 }
        },
        yAxis: {
            type: 'log',
            name: 'Energy Requirement (Solar Masses)',
            axisLine: { lineStyle: { color: '#7b2fff' } },
            axisLabel: { color: '#fff' }
        },
        series: [
            {
                type: 'bar',
                data: [
                    { value: 1000000000, itemStyle: { color: '#ff0000' }, name: '> Universe mass' },
                    { value: 3, itemStyle: { color: '#ff6600' }, name: '3 Solar masses' },
                    { value: 0.00000001, itemStyle: { color: '#ffaa00' }, name: 'Milligrams' },
                    { value: 0.0000007, itemStyle: { color: '#ffd700' }, name: '700 kg' },
                    { value: 0.000001, itemStyle: { color: '#00ff88' }, name: 'Positive energy' },
                    { value: 0.0000001, itemStyle: { color: '#00d4ff' }, name: 'AI optimized' }
                ],
                barWidth: '60%',
                label: {
                    show: true, position: 'top', color: '#fff', fontSize: 10,
                    formatter: function(params) { return params.name; }
                }
            }
        ]
    });

    // Make charts responsive
    window.addEventListener('resize', function() {
        evolutionChart.resize();
        subsystemChart.resize();
        speedChart.resize();
        galaxyChart.resize();
        colonizationChart.resize();
        energyChart.resize();
    });
}

// Setup Intersection Observer for Scroll Animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// Initialize when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    createStarfield();
    initCharts();
    setupScrollAnimations();
    
    // Hide loading screen after a short delay
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 1000);
});
