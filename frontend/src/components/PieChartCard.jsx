// src/components/PieChartCard.jsx
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Sector,
} from "recharts";
import Card from "react-bootstrap/Card";
import { useState } from "react";
import { FiRefreshCw } from "react-icons/fi";

// Warna yang lebih modern untuk BIGCART theme
const COLORS = [
  '#4F46E5', // Indigo
  '#7C3AED', // Purple
  '#059669', // Emerald
  '#D97706', // Amber
  '#DC2626', // Red
  '#0891B2', // Cyan
  '#9333EA', // Violet
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#10B981', // Green
];

// Warna untuk hover
const HOVER_COLORS = [
  '#6366F1',
  '#8B5CF6',
  '#34D399',
  '#FBBF24',
  '#F87171',
  '#22D3EE',
  '#A78BFA',
  '#FCD34D',
  '#F87171',
  '#34D399',
];

function PieChartCard({ 
  title, 
  data = [], 
  dataKey = "value", 
  nameKey = "name",
  isLoading = false,
  onRefresh,
  innerRadius = 60, // Untuk donut chart (0 = pie, >0 = donut)
  showLabel = true,
  showLegend = true,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Format Rupiah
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
  
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {

    const item = payload[0].payload;

    const percentage =
      total > 0
        ? ((item[dataKey] / total) * 100).toFixed(1)
        : 0;

    return (
      <div className="custom-tooltip">

        <div className="tooltip-label">
          {item[nameKey]}
        </div>

        <div className="tooltip-item">
          <span className="tooltip-name">Revenue:</span>

          <span className="tooltip-value">
            {formatCurrency(item[dataKey])}
          </span>
        </div>

        <div className="tooltip-item">
          <span className="tooltip-name">Percentage:</span>

          <span className="tooltip-value">
            {percentage}%
          </span>
        </div>

      </div>
    );
  }

  return null;
};

  // Custom Label (di dalam pie)
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize={12}
        fontWeight={600}
      >
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    );
  };

  // Active shape untuk hover effect
  const renderActiveShape = (props) => {
    const {
      cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle,
      fill, payload, percent, value,
    } = props;
    
    const RADIAN = Math.PI / 180;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';

    return (
      <g>
        <text x={cx} y={cy - 10} dy={8} textAnchor="middle" fill={fill} fontSize={18} fontWeight={700}>
          {payload[nameKey]}
        </text>
        <text x={cx} y={cy + 20} dy={8} textAnchor="middle" fill="#64748B" fontSize={13}>
          {formatCurrency(value)}
        </text>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          opacity={0.9}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
        <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#333" fontSize={12}>
          {`${(percent * 100).toFixed(1)}%`}
        </text>
      </g>
    );
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <Card className="chart-card shadow-sm border-0 h-100">
        <Card.Body>
          <div className="chart-header">
            <h5 className="chart-title">{title}</h5>
          </div>
          <div className="pie-skeleton">
            <div className="skeleton-circle"></div>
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
            <div className="empty-icon">🥧</div>
            <p className="empty-text">No data available</p>
          </div>
        </Card.Body>
      </Card>
    );
  }

  // Calculate total for percentage
  const total = data.reduce((sum, item) => sum + (item[dataKey] || 0), 0);

  // Sort data by value (descending)
  const sortedData = [...data].sort((a, b) => (b[dataKey] || 0) - (a[dataKey] || 0));

  return (
    <Card className="chart-card shadow-sm border-0 h-100">
      <Card.Body>
        {/* Header */}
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
          </div>
        </div>

        {/* Total Revenue Summary */}
        <div className="pie-total">
          <span className="pie-total-label">Total</span>
          <span className="pie-total-value">{formatCurrency(total)}</span>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={sortedData}
              dataKey={dataKey}
              nameKey={nameKey}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={100}
              paddingAngle={2}
              label={showLabel ? renderCustomLabel : false}
              labelLine={false}
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              onMouseEnter={(_, index) => {
                setActiveIndex(index);
                setHoveredIndex(index);
              }}
              onMouseLeave={() => {
                setActiveIndex(null);
                setHoveredIndex(null);
              }}
              animationDuration={1500}
              animationBegin={300}
              cursor="pointer"
            >
              {sortedData.map((entry, index) => {
                const percentage = ((entry[dataKey] || 0) / total) * 100;
                // Hanya tampilkan label jika persentase > 5%
                const shouldShowLabel = percentage > 5;
                
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    style={{
                      transition: 'all 0.3s ease',
                      opacity: hoveredIndex !== null && hoveredIndex !== index ? 0.6 : 1,
                      transform: activeIndex === index ? 'scale(1.02)' : 'scale(1)',
                      transformOrigin: 'center',
                    }}
                    stroke="white"
                    strokeWidth={2}
                  />
                );
              })}
            </Pie>

            <Tooltip content={<CustomTooltip />} />

            {showLegend && (
              <Legend
                verticalAlign="bottom"
                height={60}
                iconType="circle"
                iconSize={10}
                wrapperStyle={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#64748B',
                  paddingTop: 10,
                }}
                formatter={(value, entry) => {
                  const item = sortedData.find(d => d[nameKey] === value);
                  if (item) {
                    const percentage = ((item[dataKey] || 0) / total * 100).toFixed(1);
                    return `${value} (${percentage}%)`;
                  }
                  return value;
                }}
              />
            )}
          </PieChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card>
  );
}

export default PieChartCard;