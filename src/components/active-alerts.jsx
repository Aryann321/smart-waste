import React from 'react';
import { Bell, AlertTriangle, Battery, Wifi, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Minimal UI components as you provided...

const Card = ({ children, className = '' }) => (
  <div
    className={className}
    style={{
      backgroundColor: 'rgba(255,255,255,0.7)',
      borderRadius: '12px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #d1fae5',
      padding: '1rem',
      marginBottom: '1rem',
    }}
  >
    {children}
  </div>
);

const CardHeader = ({ children, className = '' }) => (
  <div
    className={className}
    style={{
      borderBottom: '1px solid #d1fae5',
      paddingBottom: '0.5rem',
      marginBottom: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}
  >
    {children}
  </div>
);

const CardTitle = ({ children, className = '' }) => (
  <h2
    className={className}
    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#065f46', margin: 0 }}
  >
    {children}
  </h2>
);

const CardContent = ({ children, className = '' }) => <div className={className}>{children}</div>;

const Badge = ({ children, className = '', style = {} }) => {
  const baseStyle = {
    padding: '0.15rem 0.5rem',
    fontSize: '0.75rem',
    fontWeight: '600',
    borderRadius: '0.375rem',
    border: '1px solid',
    display: 'inline-block',
    color: '#065f46',
    backgroundColor: '#d1fae5',
    borderColor: '#a7f3d0',
    ...style,
  };
  return (
    <span className={className} style={baseStyle}>
      {children}
    </span>
  );
};

const Button = ({ children, className = '', size, variant, style = {}, ...props }) => {
  const baseStyle = {
    padding: size === 'sm' ? '0.25rem 0.75rem' : '0.5rem 1rem',
    fontSize: size === 'sm' ? '0.875rem' : '1rem',
    borderRadius: '0.375rem',
    border: variant === 'outline' ? '1px solid #34d399' : 'none',
    backgroundColor: variant === 'outline' ? 'transparent' : '#34d399',
    color: variant === 'outline' ? '#059669' : 'white',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    width: className.includes('w-full') ? '100%' : 'auto',
    ...style,
  };

  return (
    <button
      className={className}
      style={baseStyle}
      {...props}
      onMouseEnter={(e) => {
        if (variant === 'outline') e.currentTarget.style.backgroundColor = '#d1fae5';
      }}
      onMouseLeave={(e) => {
        if (variant === 'outline') e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {children}
    </button>
  );
};

const Skeleton = ({ className = '', style = {} }) => (
  <div
    className={className}
    style={{
      backgroundColor: '#e5e7eb',
      borderRadius: '9999px',
      animation: 'pulse 1.5s ease-in-out infinite',
      width: '1rem',
      height: '1rem',
      ...style,
    }}
  />
);

// Alert icons mapping
const alertIcons = {
  bin_full: AlertTriangle,
  maintenance_required: Clock,
  low_battery: Battery,
  offline: Wifi,
  unusual_activity: AlertTriangle,
};

const alertColors = {
  critical: { backgroundColor: '#fee2e2', color: '#b91c1c', borderColor: '#fecaca' },
  high: { backgroundColor: '#ffedd5', color: '#c2410c', borderColor: '#fed7aa' },
  medium: { backgroundColor: '#fef3c7', color: '#a16207', borderColor: '#fde68a' },
  low: { backgroundColor: '#dbeafe', color: '#1e40af', borderColor: '#bfdbfe' },
};

// Dummy alert data
const dummyAlerts = [
  {
    id: 'alert-1',
    bin_id: 'Shivalik College Bin',
    alert_type: 'bin_full',
    priority: 'critical',
    message: 'Bin is full and needs immediate attention.',
  },
  {
    id: 'alert-2',
    bin_id: 'Clock Tower Bin',
    alert_type: 'low_battery',
    priority: 'medium',
    message: 'Battery level is low, consider charging the sensor.',
  },
  {
    id: 'alert-3',
    bin_id: 'ISBT Bin',
    alert_type: 'maintenance_required',
    priority: 'high',
    message: 'Scheduled maintenance is due for this bin.',
  },
];

export default function ActiveAlerts({ alerts = dummyAlerts, isLoading = false }) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <Bell size={20} />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    border: '1px solid #d1fae5',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                  }}
                >
                  <Skeleton style={{ width: '1.25rem', height: '1.25rem', marginTop: '0.125rem' }} />
                  <div style={{ flex: 1 }}>
                    <Skeleton
                      style={{ height: '1rem', width: '8rem', marginBottom: '0.5rem', borderRadius: '6px' }}
                    />
                    <Skeleton style={{ height: '0.75rem', width: '12rem', borderRadius: '6px' }} />
                  </div>
                  <Skeleton style={{ height: '1.5rem', width: '3rem', borderRadius: '9999px' }} />
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Bell size={20} />
          Active Alerts
        </CardTitle>
        {alerts.length > 0 && (
          <Badge style={{ backgroundColor: '#fee2e2', color: '#b91c1c', borderColor: '#fecaca' }}>
            {alerts.length}
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <AnimatePresence>
            {alerts.length > 0 ? (
              alerts.map((alert) => {
                const IconComponent = alertIcons[alert.alert_type] || AlertTriangle;
                return (
                  <motion.div
                    key={alert.id || `${alert.bin_id}-${alert.alert_type}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      padding: '1rem',
                      borderRadius: '12px',
                      border: '1px solid #e5e7eb',
                      backgroundColor: 'white',
                      cursor: 'default',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                      <IconComponent size={20} color="#4b5563" style={{ marginTop: 2 }} />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 4 }}
                        >
                          <span style={{ fontWeight: 600, color: '#111827' }}>Bin {alert.bin_id}</span>
                          <Badge style={alertColors[alert.priority] || {}}> {alert.priority} </Badge>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: '#4b5563', margin: 0 }}>{alert.message}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      style={{
                        width: '100%',
                        marginTop: '0.75rem',
                        borderColor: '#34d399',
                        color: '#059669',
                        backgroundColor: 'transparent',
                      }}
                      onClick={() => alert(`Resolve alert id: ${alert.id}`)}
                    >
                      Resolve
                    </Button>
                  </motion.div>
                );
              })
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: '#6b7280' }}>
                <Bell size={48} style={{ margin: '0 auto 1rem' }} />
                <p>No active alerts</p>
                <p style={{ fontSize: '0.875rem' }}>All systems running smoothly</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
