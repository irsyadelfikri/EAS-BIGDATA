// src/components/BarChartCard.jsx
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";
import Card from "react-bootstrap/Card";
import { useState } from "react";
import { FiDownload, FiRefreshCw } from "react-icons/fi";

// Warna gradient untuk bar chart
const COLORS = [
  '#4F46E5', // Indigo
  '#7C3AED', // Purple
  '#059669', // Emerald
  '#D97706', // Amber
  '#DC2626', // Red
  '#0891B2', // Cyan
  '#9333EA', // Violet
];

function BarChartCard({ 
  title, 
  data = [], 
  dataKey = "name", 
  valueKey = "value",
  color = "#4F46E5",
  isLoading = false,
  onRefresh,
  showLegend = true,
  stacked = false,
  secondDataKey,
  secondValueKey,
  secondColor = "#7C3AED",
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  // Format Rupiah untuk tooltip
  const formatCurrency = (value) => {
    if (value >= 1000000000) {
      return `Rp ${(value / 1000000000).toFixed(1)}B`;
    }
    if (value >= 1000000) {
      return `Rp ${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `Rp ${(value / 1000).toFixed(0)}K`;
    }
    return `Rp ${value}`;
  };

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <div className="tooltip-label">{label}</div>
          {payload.map((entry, index) => (
            <div key={index} className="tooltip-item">
              <span 
                className="tooltip-dot" 
                style={{ backgroundColor: entry.color || color }}
              />
              <span className="tooltip-name">{entry.name || valueKey}:</span>
              <span className="tooltip-value">
                {typeof entry.value === 'number' && entry.value > 1000 
                  ? formatCurrency(entry.value) 
                  : entry.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <Card className="chart-card shadow-sm border-0 h-100">
        <Card.Body>
          <div className="chart-header">
            <h5 className="chart-title">{title}</h5>
          </div>
          <div className="chart-skeleton">
            <div className="skeleton-bar"></div>
            <div className="skeleton-bar"></div>
            <div className="skeleton-bar"></div>
            <div className="skeleton-bar"></div>
            <div className="skeleton-bar"></div>
          </div>
        </Card.Body>
      </Card>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    return (
      <Card className="chart-card shadow-sm border-0 h-100">
        <Card.Body>
          <div className="chart-header">
            <h5 className="chart-title">{title}</h5>
          </div>
          <div className="chart-empty">
            <div className="empty-icon">📊</div>
            <p className="empty-text">No data available</p>
          </div>
        </Card.Body>
      </Card>
    );
  }

  // Process data for stacked chart
  const chartData = stacked && secondDataKey && secondValueKey
    ? data.map(item => ({
        ...item,
        [valueKey]: item[valueKey] || 0,
        [secondValueKey]: item[secondValueKey] || 0,
      }))
    : data;

  return (
    <Card className="chart-card shadow-sm border-0 h-100">
      <Card.Body>
        {/* Header dengan Actions */}
        <div className="chart-header">
          <h5 className="chart-title">{title}</h5>
          <div className="chart-actions">
            {onRefresh && (
              <button 
                className="chart-action-btn"
                onClick={onRefresh}
                title="Refresh data"
              >
                <FiRefreshCw size={16} />
              </button>
            )}
            <button 
              className="chart-action-btn"
              onClick={() => {
                // Export chart as image (placeholder)
                console.log('Export chart');
              }}
              title="Download chart"
            >
              <FiDownload size={16} />
            </button>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart 
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
            onMouseMove={(state) => {
              if (state && state.activeTooltipIndex !== undefined) {
                setActiveIndex(state.activeTooltipIndex);
              }
            }}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#F1F5F9" 
              vertical={false}
            />
            
            <XAxis 
              dataKey={dataKey}
              axisLine={false}
              tickLine={false}
              tick={{ 
                fill: '#64748B', 
                fontSize: 12,
                fontWeight: 500,
              }}
              dy={8}
            />
            
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ 
                fill: '#64748B', 
                fontSize: 12,
                fontWeight: 500,
              }}
              tickFormatter={(value) => {
                if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                return value;
              }}
              dx={-8}
            />
            
            <Tooltip content={<CustomTooltip />} />

            {showLegend && (
              <Legend 
                verticalAlign="top"
                height={36}
                iconType="circle"
                iconSize={8}
                wrapperStyle={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#64748B',
                }}
              />
            )}

            {/* Main Bar */}
            <Bar 
              dataKey={valueKey}
              fill={color}
              radius={[6, 6, 0, 0]}
              maxBarSize={60}
              animationDuration={1500}
              animationBegin={300}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`}
                  fill={activeIndex === index ? color : `${color}99`}
                  style={{
                    transition: 'fill 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                />
              ))}
            </Bar>

            {/* Second Bar for stacked chart */}
            {stacked && secondDataKey && (
              <Bar 
                dataKey={secondValueKey}
                fill={secondColor}
                radius={[6, 6, 0, 0]}
                maxBarSize={60}
                animationDuration={1500}
                animationBegin={500}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell2-${index}`}
                    fill={activeIndex === index ? secondColor : `${secondColor}99`}
                    style={{
                      transition: 'fill 0.3s ease',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </Bar>
            )}
          </BarChart>
        </ResponsiveContainer>

        {/* Footer: Summary Stats */}
        <div className="chart-footer">
          <div className="chart-stat">
            <span className="stat-label">Total</span>
            <span className="stat-value">
              {formatCurrency(
                data.reduce((sum, item) => sum + (item[valueKey] || 0), 0)
              )}
            </span>
          </div>
          <div className="chart-stat">
            <span className="stat-label">Average</span>
            <span className="stat-value">
              {formatCurrency(
                data.reduce((sum, item) => sum + (item[valueKey] || 0), 0) / data.length
              )}
            </span>
          </div>
          <div className="chart-stat">
            <span className="stat-label">Peak</span>
            <span className="stat-value">
              {formatCurrency(
                Math.max(...data.map(item => item[valueKey] || 0))
              )}
            </span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default BarChartCard;