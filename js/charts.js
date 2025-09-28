// Charts visualization using Chart.js
document.addEventListener('DOMContentLoaded', function() {
    createResolutionChart();
    createAccuracyChart();
});

function createResolutionChart() {
    const ctx = document.getElementById('resolutionChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Original', 'Bicubic', 'SRCNN', 'ESRGAN', 'Our Method'],
            datasets: [{
                label: 'Resolution Enhancement Factor',
                data: [1.0, 2.1, 2.8, 3.2, 4.2],
                backgroundColor: [
                    'rgba(255, 107, 53, 0.6)',
                    'rgba(255, 193, 7, 0.6)',
                    'rgba(76, 175, 80, 0.6)',
                    'rgba(156, 39, 176, 0.6)',
                    'rgba(0, 212, 255, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 107, 53, 1)',
                    'rgba(255, 193, 7, 1)',
                    'rgba(76, 175, 80, 1)',
                    'rgba(156, 39, 176, 1)',
                    'rgba(0, 212, 255, 1)'
                ],
                borderWidth: 2,
                borderRadius: 5,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#00d4ff',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#fff',
                        font: {
                            size: 12
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#fff',
                        font: {
                            size: 11
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

function createAccuracyChart() {
    const ctx = document.getElementById('accuracyChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['PSNR', 'SSIM', 'Temperature Accuracy', 'Processing Speed', 'Edge Preservation', 'Noise Reduction'],
            datasets: [
                {
                    label: 'Traditional Methods',
                    data: [65, 72, 78, 85, 70, 68],
                    borderColor: 'rgba(255, 107, 53, 0.8)',
                    backgroundColor: 'rgba(255, 107, 53, 0.2)',
                    pointBackgroundColor: 'rgba(255, 107, 53, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    borderWidth: 2
                },
                {
                    label: 'Our Method',
                    data: [94, 91, 95, 88, 93, 89],
                    borderColor: 'rgba(0, 212, 255, 0.8)',
                    backgroundColor: 'rgba(0, 212, 255, 0.2)',
                    pointBackgroundColor: 'rgba(0, 212, 255, 1)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fff',
                        font: {
                            size: 12
                        },
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#00d4ff',
                    borderWidth: 1
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    },
                    pointLabels: {
                        color: '#fff',
                        font: {
                            size: 11
                        }
                    },
                    ticks: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

// Performance metrics animation
function animateMetrics() {
    const metrics = document.querySelectorAll('.metric-value');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                let currentValue = 0;
                const numericValue = parseFloat(finalValue);
                const suffix = finalValue.replace(/[\d.]/g, '');

                const increment = numericValue / 50;
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        currentValue = numericValue;
                        clearInterval(timer);
                    }

                    if (suffix === 'x') {
                        target.textContent = currentValue.toFixed(1) + 'x';
                    } else if (suffix === '%') {
                        target.textContent = Math.round(currentValue) + '%';
                    } else if (suffix === '°C') {
                        target.textContent = currentValue.toFixed(2) + '°C';
                    } else if (suffix === 'ms') {
                        target.textContent = Math.round(currentValue) + 'ms';
                    }
                }, 30);

                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    metrics.forEach(metric => {
        observer.observe(metric);
    });
}

// Initialize metric animations
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(animateMetrics, 1000);
});

// Chart color themes
Chart.defaults.color = '#fff';
Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

// Custom chart animations
const originalDraw = Chart.controllers.bar.prototype.draw;
Chart.controllers.bar.prototype.draw = function(ease) {
    const meta = this.getMeta();
    const elements = meta.data || [];

    elements.forEach((element, index) => {
        if (ease < 1) {
            const animationProgress = ease;
            element.base = element.base * animationProgress;
        }
    });

    originalDraw.call(this, ease);
};