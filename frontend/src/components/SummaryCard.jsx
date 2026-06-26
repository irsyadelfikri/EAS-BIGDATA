// src/components/SummaryCard.jsx
import Card from "react-bootstrap/Card";

function SummaryCard({ 
  title, 
  value, 
  color,
  icon: Icon,     // Icon component dari react-icons
  bgColor,        // Background color untuk icon wrapper
  trend,          // String seperti "+12.5%"
  trendUp         // Boolean true/false
}) {
  return (
    <Card className="summary-card shadow-sm border-0">
      <Card.Body>
        <div className="summary-card-content">
          {/* Left side: Title, Value, Trend */}
          <div className="summary-left">
            <h6 className="summary-label">{title}</h6>
            <h2 className="summary-value">{value}</h2>
            
            {/* Trend indicator */}
            {trend && (
              <div className={`summary-trend ${trendUp ? 'up' : 'down'}`}>
                {trendUp ? '↑' : '↓'} {trend}
              </div>
            )}
          </div>

          {/* Right side: Icon with background */}
          {Icon && (
            <div 
              className="summary-icon-wrapper"
              style={{ backgroundColor: bgColor || '#EEF2FF' }}
            >
              <Icon 
                size={28} 
                style={{ color: color || '#4F46E5' }}
              />
            </div>
          )}
        </div>

        {/* Animated progress bar (optional) */}
        <div className="summary-progress-bar">
          <div 
            className="summary-progress-fill"
            style={{ 
              width: trendUp ? '100%' : '60%',
              backgroundColor: color 
            }}
          />
        </div>
      </Card.Body>
    </Card>
  );
}

export default SummaryCard;