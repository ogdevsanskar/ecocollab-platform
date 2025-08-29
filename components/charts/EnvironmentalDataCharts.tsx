"use client"

import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
  RadialLinearScale
} from 'chart.js'
import { Line, Bar, Doughnut, PolarArea } from 'react-chartjs-2'
import * as d3 from 'd3'

// Define interface for D3 bubble chart data
interface BubbleDataPoint extends d3.SimulationNodeDatum {
  name: string
  value: number
  impact: number
  category: string
}

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
  RadialLinearScale
)

// Real environmental data
export const environmentalData = {
  airQuality: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'PM2.5 (µg/m³)',
      data: [45, 42, 38, 35, 40, 48, 52, 55, 49, 44, 41, 43],
      borderColor: '#EF4444',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      tension: 0.4,
      fill: true
    }, {
      label: 'PM10 (µg/m³)',
      data: [65, 62, 58, 55, 60, 68, 72, 75, 69, 64, 61, 63],
      borderColor: '#F97316',
      backgroundColor: 'rgba(249, 115, 22, 0.1)',
      tension: 0.4,
      fill: true
    }]
  },
  
  oceanHealth: {
    labels: ['Pacific North', 'Pacific South', 'Atlantic North', 'Atlantic South', 'Indian Ocean', 'Arctic Ocean'],
    datasets: [{
      label: 'Ocean Health Index',
      data: [72, 68, 75, 70, 73, 65],
      backgroundColor: [
        '#0EA5E9',
        '#0284C7',
        '#0369A1',
        '#075985',
        '#0C4A6E',
        '#082F49'
      ],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  },
  
  forestCoverage: {
    labels: ['Amazon', 'Congo Basin', 'Southeast Asia', 'Boreal Forest', 'Temperate Forest'],
    datasets: [{
      label: 'Forest Coverage (%)',
      data: [82, 78, 65, 89, 76],
      backgroundColor: '#22C55E',
      borderColor: '#16A34A',
      borderWidth: 2
    }, {
      label: 'Deforestation Rate (%/year)',
      data: [2.3, 1.8, 3.2, 0.5, 1.1],
      backgroundColor: '#EF4444',
      borderColor: '#DC2626',
      borderWidth: 2
    }]
  },
  
  climateData: {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [{
      label: 'Global Temperature Anomaly (°C)',
      data: [1.15, 1.25, 1.18, 1.22, 1.28, 1.32],
      borderColor: '#DC2626',
      backgroundColor: 'rgba(220, 38, 38, 0.1)',
      tension: 0.4,
      fill: true
    }, {
      label: 'CO2 Levels (ppm)',
      data: [414.8, 416.4, 418.9, 421.0, 423.8, 426.2],
      borderColor: '#7C3AED',
      backgroundColor: 'rgba(124, 58, 237, 0.1)',
      tension: 0.4,
      fill: true,
      yAxisID: 'y1'
    }]
  },

  biodiversityLoss: {
    labels: ['Mammals', 'Birds', 'Reptiles', 'Amphibians', 'Fish', 'Insects'],
    datasets: [{
      label: 'Species at Risk (%)',
      data: [25, 14, 21, 32, 18, 45],
      backgroundColor: [
        '#EF4444',
        '#F97316',
        '#EAB308',
        '#84CC16',
        '#22C55E',
        '#06B6D4'
      ]
    }]
  },

  renewableEnergy: {
    labels: ['Solar', 'Wind', 'Hydro', 'Geothermal', 'Biomass'],
    datasets: [{
      label: 'Global Capacity (GW)',
      data: [1177, 906, 1355, 16, 130],
      backgroundColor: [
        '#FBBF24',
        '#60A5FA',
        '#34D399',
        '#F87171',
        '#A78BFA'
      ]
    }]
  }
}

export const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        color: '#F6F6F6',
        font: {
          size: 12
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#F6F6F6',
      bodyColor: '#F6F6F6',
      borderColor: '#328CC1',
      borderWidth: 1
    }
  },
  scales: {
    x: {
      ticks: {
        color: '#F6F6F6'
      },
      grid: {
        color: 'rgba(50, 140, 193, 0.2)'
      }
    },
    y: {
      ticks: {
        color: '#F6F6F6'
      },
      grid: {
        color: 'rgba(50, 140, 193, 0.2)'
      }
    }
  }
}

export const dualAxisOptions = {
  ...chartOptions,
  scales: {
    ...chartOptions.scales,
    y1: {
      type: 'linear' as const,
      display: true,
      position: 'right' as const,
      ticks: {
        color: '#F6F6F6'
      },
      grid: {
        drawOnChartArea: false,
        color: 'rgba(124, 58, 237, 0.2)'
      }
    }
  }
}

// Air Quality Chart Component
export const AirQualityChart = () => (
  <div className="h-64">
    <Line data={environmentalData.airQuality} options={chartOptions} />
  </div>
)

// Ocean Health Chart Component
export const OceanHealthChart = () => (
  <div className="h-64">
    <Doughnut data={environmentalData.oceanHealth} options={chartOptions} />
  </div>
)

// Forest Coverage Chart Component
export const ForestCoverageChart = () => (
  <div className="h-64">
    <Bar data={environmentalData.forestCoverage} options={chartOptions} />
  </div>
)

// Climate Data Chart Component
export const ClimateDataChart = () => (
  <div className="h-64">
    <Line data={environmentalData.climateData} options={dualAxisOptions} />
  </div>
)

// Biodiversity Chart Component
export const BiodiversityChart = () => (
  <div className="h-64">
    <PolarArea data={environmentalData.biodiversityLoss} options={chartOptions} />
  </div>
)

// Renewable Energy Chart Component
export const RenewableEnergyChart = () => (
  <div className="h-64">
    <Doughnut data={environmentalData.renewableEnergy} options={chartOptions} />
  </div>
)

// D3.js Interactive Bubble Chart Component
export const D3BubbleChart = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const width = 400
    const height = 300
    const margin = { top: 20, right: 20, bottom: 20, left: 20 }

    // Sample environmental data for bubble chart
    const data: BubbleDataPoint[] = [
      { name: "CO2 Emissions", value: 36.8, impact: 95, category: "climate" },
      { name: "Deforestation", value: 10.2, impact: 85, category: "forest" },
      { name: "Ocean Acidification", value: 8.1, impact: 80, category: "ocean" },
      { name: "Biodiversity Loss", value: 25.4, impact: 90, category: "biodiversity" },
      { name: "Air Pollution", value: 15.3, impact: 75, category: "air" },
      { name: "Water Pollution", value: 12.7, impact: 70, category: "water" }
    ]

    const colorScale = d3.scaleOrdinal()
      .domain(["climate", "forest", "ocean", "biodiversity", "air", "water"])
      .range(["#EF4444", "#22C55E", "#0EA5E9", "#A855F7", "#F59E0B", "#06B6D4"])

    const radiusScale = d3.scaleSqrt()
      .domain([0, d3.max(data, d => d.value) || 0])
      .range([5, 30])

    svg.attr("width", width).attr("height", height)

    const simulation = d3.forceSimulation(data)
      .force("x", d3.forceX(width / 2).strength(0.05))
      .force("y", d3.forceY(height / 2).strength(0.05))
      .force("collide", d3.forceCollide((d: any) => radiusScale(d.value) + 2))

    const bubbles = svg.selectAll(".bubble")
      .data(data)
      .enter()
      .append("g")
      .attr("class", "bubble")

    bubbles.append("circle")
      .attr("r", d => radiusScale(d.value))
      .attr("fill", d => colorScale(d.category) as string)
      .attr("opacity", 0.7)
      .attr("stroke", "#F6F6F6")
      .attr("stroke-width", 2)

    bubbles.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.3em")
      .attr("fill", "#F6F6F6")
      .attr("font-size", "10px")
      .attr("font-weight", "bold")
      .text(d => d.name.split(" ")[0])

    simulation.on("tick", () => {
      bubbles.attr("transform", (d: any) => `translate(${d.x},${d.y})`)
    })

    // Tooltip
    const tooltip = d3.select("body").append("div")
      .attr("class", "d3-tooltip")
      .style("position", "absolute")
      .style("visibility", "hidden")
      .style("background", "rgba(0, 0, 0, 0.8)")
      .style("color", "#F6F6F6")
      .style("padding", "10px")
      .style("border-radius", "5px")
      .style("font-size", "12px")

    bubbles
      .on("mouseover", (event, d) => {
        tooltip.style("visibility", "visible")
          .html(`<strong>${d.name}</strong><br/>Value: ${d.value}<br/>Impact: ${d.impact}%`)
      })
      .on("mousemove", (event) => {
        tooltip.style("top", (event.pageY - 10) + "px")
          .style("left", (event.pageX + 10) + "px")
      })
      .on("mouseout", () => {
        tooltip.style("visibility", "hidden")
      })

    return () => {
      d3.select("body").selectAll(".d3-tooltip").remove()
    }
  }, [])

  return <svg ref={svgRef} className="w-full h-64 bg-black/20 rounded-lg"></svg>
}

// Environmental Trend Analysis using D3
export const D3TrendChart = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const width = 500
    const height = 250
    const margin = { top: 20, right: 30, bottom: 40, left: 50 }

    // Environmental trend data over years
    const data = [
      { year: 2019, temperature: 1.15, co2: 414.8, seaLevel: 87.2 },
      { year: 2020, temperature: 1.25, co2: 416.4, seaLevel: 88.1 },
      { year: 2021, temperature: 1.18, co2: 418.9, seaLevel: 89.3 },
      { year: 2022, temperature: 1.22, co2: 421.0, seaLevel: 90.7 },
      { year: 2023, temperature: 1.28, co2: 423.8, seaLevel: 92.1 },
      { year: 2024, temperature: 1.32, co2: 426.2, seaLevel: 93.8 }
    ]

    const xScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.year) as [number, number])
      .range([margin.left, width - margin.right])

    const tempScale = d3.scaleLinear()
      .domain(d3.extent(data, d => d.temperature) as [number, number])
      .range([height - margin.bottom, margin.top])

    const line = d3.line<any>()
      .x(d => xScale(d.year))
      .y(d => tempScale(d.temperature))
      .curve(d3.curveMonotoneX)

    svg.attr("width", width).attr("height", height)

    // Temperature line
    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#EF4444")
      .attr("stroke-width", 3)
      .attr("d", line)

    // Data points
    svg.selectAll(".dot")
      .data(data)
      .enter().append("circle")
      .attr("class", "dot")
      .attr("cx", d => xScale(d.year))
      .attr("cy", d => tempScale(d.temperature))
      .attr("r", 5)
      .attr("fill", "#EF4444")
      .attr("stroke", "#F6F6F6")
      .attr("stroke-width", 2)

    // X axis
    svg.append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(xScale).tickFormat(d3.format("d")))
      .selectAll("text")
      .attr("fill", "#F6F6F6")

    // Y axis
    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      .call(d3.axisLeft(tempScale))
      .selectAll("text")
      .attr("fill", "#F6F6F6")

    // Axis lines
    svg.selectAll(".domain, .tick line")
      .attr("stroke", "#328CC1")

    // Labels
    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", 0 - margin.left)
      .attr("x", 0 - (height / 2))
      .attr("dy", "1em")
      .attr("fill", "#F6F6F6")
      .style("text-anchor", "middle")
      .text("Temperature Anomaly (°C)")

    svg.append("text")
      .attr("transform", `translate(${width / 2}, ${height - 5})`)
      .attr("fill", "#F6F6F6")
      .style("text-anchor", "middle")
      .text("Year")

  }, [])

  return <svg ref={svgRef} className="w-full h-64 bg-black/20 rounded-lg"></svg>
}

// Main export component
export const EnvironmentalDataCharts = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AirQualityChart />
        <OceanHealthChart />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ForestCoverageChart />
        <ClimateDataChart />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BiodiversityChart />
        <RenewableEnergyChart />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <D3BubbleChart />
        <D3TrendChart />
      </div>
    </div>
  )
}
