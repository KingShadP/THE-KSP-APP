'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useAudio } from './AudioProvider';

const INITIAL_DATA = [
  { id: 'VAULT-001', name: 'OBSIDIAN MANTLE', limit: 50, produced: 12 },
  { id: 'VAULT-002', name: 'THE PRIME CREST', limit: 25, produced: 8 },
  { id: 'VAULT-003', name: 'THE PORTAL TRENCH', limit: 15, produced: 15 },
];

export function ArtifactsChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chartData, setChartData] = useState(INITIAL_DATA);
  const [isAuditing, setIsAuditing] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [width, setWidth] = useState(800);
  const { playPulse } = useAudio();

  useEffect(() => {
    if (!chartRef.current) return;
    const container = chartRef.current;
    setWidth(container.clientWidth || 800);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width) {
          setWidth(entry.contentRect.width);
        }
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;
    const container = chartRef.current;

    const height = 300;
    const margin = { top: 32, right: 20, bottom: 42, left: 48 };

    let svg = d3.select(container).select<SVGSVGElement>('svg');
    if (svg.empty()) {
      svg = d3
        .select(container)
        .append('svg')
        .attr('class', 'artifacts-svg')
        .attr('width', '100%')
        .attr('height', height);
    }

    svg.attr('viewBox', `0 0 ${width} ${height}`);

    const defs = svg.select('defs');
    if (defs.empty()) {
      const newDefs = svg.append('defs');

      const maxGradient = newDefs
        .append('linearGradient')
        .attr('id', 'max-grad')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '0%')
        .attr('y2', '100%');
      maxGradient.append('stop').attr('offset', '0%').attr('stop-color', '#E5E4E2').attr('stop-opacity', 0.1);
      maxGradient.append('stop').attr('offset', '100%').attr('stop-color', '#E5E4E2').attr('stop-opacity', 0.0);

      const producedGradient = newDefs
        .append('linearGradient')
        .attr('id', 'prod-grad')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '0%')
        .attr('y2', '100%');
      producedGradient.append('stop').attr('offset', '0%').attr('stop-color', '#93000a').attr('stop-opacity', 0.85);
      producedGradient.append('stop').attr('offset', '100%').attr('stop-color', '#5E0008').attr('stop-opacity', 0.35);
    }

    const maxVal = d3.max(chartData, (d) => Math.max(d.limit, d.produced)) || 50;
    const yMax = Math.ceil(maxVal / 10) * 10;

    const x = d3
      .scaleBand()
      .domain(chartData.map((d) => d.name))
      .range([margin.left, width - margin.right])
      .padding(0.42);

    const y = d3.scaleLinear().domain([0, yMax]).range([height - margin.bottom, margin.top]);

    let gridLinesGroup = svg.select<SVGGElement>('g.grid-lines');
    if (gridLinesGroup.empty()) gridLinesGroup = svg.append('g').attr('class', 'grid-lines');

    let xAxisGroup = svg.select<SVGGElement>('g.x-axis');
    if (xAxisGroup.empty()) xAxisGroup = svg.append('g').attr('class', 'x-axis');

    let yAxisGroup = svg.select<SVGGElement>('g.y-axis');
    if (yAxisGroup.empty()) yAxisGroup = svg.append('g').attr('class', 'y-axis');

    let limitBarsGroup = svg.select<SVGGElement>('g.limit-bars');
    if (limitBarsGroup.empty()) limitBarsGroup = svg.append('g').attr('class', 'limit-bars');

    let producedBarsGroup = svg.select<SVGGElement>('g.produced-bars');
    if (producedBarsGroup.empty()) producedBarsGroup = svg.append('g').attr('class', 'produced-bars');

    let labelsGroup = svg.select<SVGGElement>('g.labels');
    if (labelsGroup.empty()) labelsGroup = svg.append('g').attr('class', 'labels');

    const t = d3.transition().duration(950).ease(d3.easeCubicInOut);

    const styleAxes = () => {
      xAxisGroup.select('.domain').attr('stroke', 'rgba(229, 228, 226, 0.14)');
      xAxisGroup
        .selectAll('text')
        .attr('fill', 'rgba(229, 228, 226, 0.58)')
        .attr('font-family', 'var(--font-jetbrains), monospace')
        .attr('font-size', '10px')
        .attr('letter-spacing', '0.12em');

      yAxisGroup.select('.domain').attr('stroke', 'rgba(229, 228, 226, 0.14)');
      yAxisGroup.selectAll('line').attr('stroke', 'rgba(229, 228, 226, 0.06)');
      yAxisGroup
        .selectAll('text')
        .attr('fill', 'rgba(229, 228, 226, 0.45)')
        .attr('font-family', 'var(--font-jetbrains), monospace')
        .attr('font-size', '10px');
    };

    xAxisGroup
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .transition(t)
      .call(d3.axisBottom(x).tickSizeOuter(0))
      .on('end', styleAxes);

    yAxisGroup
      .attr('transform', `translate(${margin.left},0)`)
      .transition(t)
      .call(d3.axisLeft(y).ticks(4).tickSizeOuter(0))
      .on('end', styleAxes);

    styleAxes();

    const ticks = y.ticks(4);
    gridLinesGroup
      .selectAll<SVGLineElement, number>('line')
      .data(ticks)
      .join(
        (enter) =>
          enter
            .append('line')
            .attr('stroke', 'rgba(229, 228, 226, 0.06)')
            .attr('stroke-dasharray', '2,3')
            .attr('x1', margin.left)
            .attr('x2', width - margin.right)
            .attr('y1', (d) => y(d))
            .attr('y2', (d) => y(d)),
        (update) => update,
        (exit) => exit.remove()
      )
      .transition(t)
      .attr('x1', margin.left)
      .attr('x2', width - margin.right)
      .attr('y1', (d) => y(d))
      .attr('y2', (d) => y(d));

    limitBarsGroup
      .selectAll<SVGRectElement, (typeof chartData)[number]>('rect')
      .data(chartData, (d) => d.id)
      .join(
        (enter) =>
          enter
            .append('rect')
            .attr('x', (d) => x(d.name) || 0)
            .attr('y', y(0))
            .attr('height', 0)
            .attr('width', x.bandwidth())
            .attr('fill', 'url(#max-grad)')
            .attr('stroke', 'rgba(229, 228, 226, 0.18)')
            .attr('stroke-width', 1)
            .style('cursor', 'pointer')
            .on('mouseenter', (_, d) => setHoveredId(d.id))
            .on('mouseleave', () => setHoveredId(null)),
        (update) => update,
        (exit) => exit.remove()
      )
      .transition(t)
      .attr('x', (d) => x(d.name) || 0)
      .attr('width', x.bandwidth())
      .attr('y', (d) => y(d.limit))
      .attr('height', (d) => y(0) - y(d.limit));

    producedBarsGroup
      .selectAll<SVGRectElement, (typeof chartData)[number]>('rect')
      .data(chartData, (d) => d.id)
      .join(
        (enter) =>
          enter
            .append('rect')
            .attr('x', (d) => x(d.name) || 0)
            .attr('y', y(0))
            .attr('height', 0)
            .attr('width', x.bandwidth())
            .attr('fill', 'url(#prod-grad)')
            .attr('stroke', '#93000a')
            .attr('stroke-width', 1)
            .style('cursor', 'pointer')
            .on('mouseenter', (_, d) => setHoveredId(d.id))
            .on('mouseleave', () => setHoveredId(null)),
        (update) => update,
        (exit) => exit.remove()
      )
      .transition(t)
      .attr('x', (d) => x(d.name) || 0)
      .attr('width', x.bandwidth())
      .attr('y', (d) => y(d.produced))
      .attr('height', (d) => y(0) - y(d.produced));

    labelsGroup
      .selectAll<SVGTextElement, (typeof chartData)[number]>('text')
      .data(chartData, (d) => d.id)
      .join(
        (enter) =>
          enter
            .append('text')
            .attr('x', (d) => (x(d.name) || 0) + x.bandwidth() / 2)
            .attr('y', y(0))
            .attr('text-anchor', 'middle')
            .attr('fill', '#dcc57b')
            .attr('font-family', 'var(--font-jetbrains), monospace')
            .attr('font-size', '10px')
            .attr('letter-spacing', '0.16em')
            .style('opacity', 0)
            .text((d) => `${d.produced}/${d.limit}`),
        (update) => update,
        (exit) => exit.remove()
      )
      .transition(t)
      .attr('x', (d) => (x(d.name) || 0) + x.bandwidth() / 2)
      .attr('y', (d) => y(d.produced) - 10)
      .style('opacity', 1)
      .text((d) => `${d.produced}/${d.limit}`);
  }, [chartData, width]);

  const handleSimulateUpdate = () => {
    playPulse();
    setIsAuditing(true);

    setTimeout(() => {
      setChartData((prev) =>
        prev.map((item) => {
          const delta = Math.random() > 0.5 ? 1 : -1;
          const shift = Math.floor(Math.random() * 5 + 1) * delta;
          const newProduced = Math.max(2, Math.min(item.limit, item.produced + shift));
          const limitDelta = Math.random() > 0.65 ? (Math.random() > 0.5 ? 10 : -10) : 0;
          const newLimit = Math.max(newProduced + 5, Math.min(120, item.limit + limitDelta));
          return {
            ...item,
            limit: newLimit,
            produced: newProduced,
          };
        })
      );
      setIsAuditing(false);
    }, 600);
  };

  const activeSummary = chartData.find((d) => d.id === hoveredId) || chartData[0];

  return (
    <div className="w-full my-12 border border-[#E5E4E2]/12 bg-[#080808]/90 backdrop-blur-md p-6 md:p-10 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-[#E5E4E2]/10">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#dcc57b] block mb-2">
            Allocation Matrix
          </span>
          <p className="font-sans text-xs text-[#E5E4E2]/60 tabular-nums">
            {activeSummary.name}: {activeSummary.produced} issued of {activeSummary.limit} total cap
          </p>
        </div>

        <button
          type="button"
          onClick={handleSimulateUpdate}
          disabled={isAuditing}
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E5E4E2]/80 hover:text-[#dcc57b] border border-[#E5E4E2]/15 hover:border-[#dcc57b]/50 bg-[#050505] px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dcc57b]"
        >
          {isAuditing ? 'Auditing Ledger…' : 'Run Allocation Audit'}
        </button>
      </div>

      <div ref={chartRef} className="w-full h-[300px]" />
    </div>
  );
}
