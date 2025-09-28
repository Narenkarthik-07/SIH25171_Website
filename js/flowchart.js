// Flowchart visualization using D3.js
document.addEventListener('DOMContentLoaded', function() {
    createFlowchart();
});

function createFlowchart() {
    const container = document.getElementById('flowchart');
    if (!container) return;

    // Clear any existing content
    container.innerHTML = '';

    // Set up dimensions
    const width = container.offsetWidth;
    const height = 400;

    // Create SVG
    const svg = d3.select('#flowchart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    // Define flowchart data
    const steps = [
        { id: 1, name: 'Image Alignment', x: 100, y: 200, color: '#ff6b35' },
        { id: 2, name: 'Fusion Network', x: 300, y: 200, color: '#00d4ff' },
        { id: 3, name: 'Super-Resolution', x: 500, y: 200, color: '#ff6b35' },
        { id: 4, name: 'Validation', x: 700, y: 200, color: '#00d4ff' },
        { id: 5, name: 'Enhanced Output', x: 900, y: 200, color: '#4CAF50' }
    ];

    const connections = [
        { source: 1, target: 2 },
        { source: 2, target: 3 },
        { source: 3, target: 4 },
        { source: 4, target: 5 }
    ];

    // Create arrows
    svg.append('defs').selectAll('marker')
        .data(['arrow'])
        .enter().append('marker')
        .attr('id', d => d)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 15)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-5L10,0L0,5')
        .attr('class', 'arrowHead')
        .style('fill', '#00d4ff');

    // Draw connections
    svg.selectAll('.connection')
        .data(connections)
        .enter().append('line')
        .attr('class', 'connection')
        .attr('x1', d => {
            const source = steps.find(s => s.id === d.source);
            return source.x + 60;
        })
        .attr('y1', d => {
            const source = steps.find(s => s.id === d.source);
            return source.y;
        })
        .attr('x2', d => {
            const target = steps.find(s => s.id === d.target);
            return target.x - 60;
        })
        .attr('y2', d => {
            const target = steps.find(s => s.id === d.target);
            return target.y;
        })
        .style('stroke', '#00d4ff')
        .style('stroke-width', 2)
        .attr('marker-end', 'url(#arrow)')
        .style('opacity', 0)
        .transition()
        .delay((d, i) => i * 500)
        .duration(500)
        .style('opacity', 1);

    // Draw step boxes
    const stepGroups = svg.selectAll('.step')
        .data(steps)
        .enter().append('g')
        .attr('class', 'step')
        .attr('transform', d => `translate(${d.x - 60}, ${d.y - 30})`)
        .style('cursor', 'pointer');

    // Add rectangles
    stepGroups.append('rect')
        .attr('width', 120)
        .attr('height', 60)
        .attr('rx', 10)
        .style('fill', d => d.color)
        .style('fill-opacity', 0.2)
        .style('stroke', d => d.color)
        .style('stroke-width', 2)
        .style('opacity', 0)
        .transition()
        .delay((d, i) => i * 300)
        .duration(500)
        .style('opacity', 1);

    // Add text
    stepGroups.append('text')
        .attr('x', 60)
        .attr('y', 30)
        .text(d => d.name)
        .style('fill', '#fff')
        .style('text-anchor', 'middle')
        .style('dominant-baseline', 'middle')
        .style('font-size', '12px')
        .style('font-weight', '600')
        .style('opacity', 0)
        .transition()
        .delay((d, i) => i * 300 + 200)
        .duration(500)
        .style('opacity', 1);

    // Add hover effects
    stepGroups
        .on('mouseover', function(event, d) {
            d3.select(this).select('rect')
                .transition()
                .duration(200)
                .style('fill-opacity', 0.4)
                .attr('transform', 'scale(1.05)');
        })
        .on('mouseout', function(event, d) {
            d3.select(this).select('rect')
                .transition()
                .duration(200)
                .style('fill-opacity', 0.2)
                .attr('transform', 'scale(1)');
        });

    // Add input/output indicators
    const inputs = [
        { name: 'Thermal\nImages', x: 100, y: 100 },
        { name: 'Optical\nImages', x: 100, y: 300 }
    ];

    const inputGroups = svg.selectAll('.input')
        .data(inputs)
        .enter().append('g')
        .attr('class', 'input')
        .attr('transform', d => `translate(${d.x - 50}, ${d.y - 20})`);

    inputGroups.append('rect')
        .attr('width', 100)
        .attr('height', 40)
        .attr('rx', 5)
        .style('fill', 'rgba(255, 255, 255, 0.1)')
        .style('stroke', '#666')
        .style('stroke-width', 1)
        .style('stroke-dasharray', '5,5');

    inputGroups.append('text')
        .attr('x', 50)
        .attr('y', 20)
        .text(d => d.name)
        .style('fill', '#999')
        .style('text-anchor', 'middle')
        .style('dominant-baseline', 'middle')
        .style('font-size', '11px');

    // Draw input arrows
    svg.selectAll('.input-arrow')
        .data(inputs)
        .enter().append('line')
        .attr('class', 'input-arrow')
        .attr('x1', d => d.x + 50)
        .attr('y1', d => d.y)
        .attr('x2', 130)
        .attr('y2', 200)
        .style('stroke', '#666')
        .style('stroke-width', 1)
        .style('stroke-dasharray', '3,3')
        .attr('marker-end', 'url(#arrow)');
}

// Responsive flowchart
window.addEventListener('resize', function() {
    const container = document.getElementById('flowchart');
    if (container && container.querySelector('svg')) {
        createFlowchart();
    }
});