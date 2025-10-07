import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, User, Trash2, Award } from 'lucide-react';
import { format } from 'date-fns';

// ======= Utility UI Components =======

const Card = ({ children, className = '' }) => (
  <div
    className={`card ${className}`}
    style={{
      backgroundColor: 'rgba(255,255,255,0.7)',
      borderRadius: 12,
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #d1fae5',
      padding: 16,
      marginBottom: 16,
    }}
  >
    {children}
  </div>
);

const CardHeader = ({ children, className = '' }) => (
  <div
    className={`card-header ${className}`}
    style={{ borderBottom: '1px solid #d1fae5', paddingBottom: 8, marginBottom: 16 }}
  >
    {children}
  </div>
);

const CardTitle = ({ children, className = '' }) => (
  <h2
    className={`card-title ${className}`}
    style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#065f46' }}
  >
    {children}
  </h2>
);

const CardContent = ({ children, className = '' }) => (
  <div className={`card-content ${className}`}>{children}</div>
);

const Badge = ({ children, className = '', style = {} }) => (
  <span
    className={`badge ${className}`}
    style={{
      padding: '0.15rem 0.5rem',
      fontSize: 12,
      fontWeight: 600,
      borderRadius: 6,
      border: '1px solid',
      display: 'inline-block',
      ...style,
    }}
  >
    {children}
  </span>
);

const Skeleton = ({ className = '', style = {} }) => (
  <div
    className={`skeleton ${className}`}
    style={{
      backgroundColor: '#e5e7eb',
      borderRadius: 9999,
      animation: 'pulse 1.5s ease-in-out infinite',
      ...style,
    }}
  />
);

const wasteTypeColors = {
  plastic: { backgroundColor: '#dbeafe', color: '#1e40af', borderColor: '#bfdbfe' },
  paper: { backgroundColor: '#dcfce7', color: '#166534', borderColor: '#bbf7d0' },
  organic: { backgroundColor: '#ffedd5', color: '#c2410c', borderColor: '#fed7aa' },
  metal: { backgroundColor: '#f3f4f6', color: '#374151', borderColor: '#e5e7eb' },
  glass: { backgroundColor: '#cffafe', color: '#0e7490', borderColor: '#a5f3fc' },
  electronic: { backgroundColor: '#ede9fe', color: '#5b21b6', borderColor: '#c4b5fd' },
  mixed: { backgroundColor: '#fef3c7', color: '#a16207', borderColor: '#fde68a' },
};

// Add the pulse animation CSS for Skeleton
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

// ======= Dummy Data =======

const dummyDeposits = [
  {
    id: '1',
    citizen_id: 'Rajesh Kumar',
    waste_type: 'plastic',
    bin_id: 'Shivalik College Bin',
    created_date: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    points_earned: 10,
  },
  {
    id: '2',
    citizen_id: 'Priya Sharma',
    waste_type: 'paper',
    bin_id: 'Clock Tower Bin',
    created_date: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    points_earned: 8,
  },
  {
    id: '3',
    citizen_id: 'Amit Verma',
    waste_type: 'organic',
    bin_id: 'ISBT Bin',
    created_date: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    points_earned: 12,
  },
  {
    id: '4',
    citizen_id: 'Neha Joshi',
    waste_type: 'metal',
    bin_id: 'Pacific Mall Bin',
    created_date: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    points_earned: 6,
  },
  {
    id: '5',
    citizen_id: 'Karan Singh',
    waste_type: 'glass',
    bin_id: 'Rajpur Road Bin',
    created_date: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    points_earned: 7,
  },
];

// ======= Main Component =======

export default function RecentActivity({ deposits = dummyDeposits, isLoading = false }) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <Activity size={20} />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: 16,
                    borderRadius: 12,
                    border: '1px solid #d1fae5',
                  }}
                >
                  <Skeleton style={{ width: 48, height: 48, borderRadius: '50%' }} />
                  <div style={{ flex: 1 }}>
                    <Skeleton
                      style={{ height: 16, width: 192, marginBottom: 8, borderRadius: 6 }}
                    />
                    <Skeleton style={{ height: 12, width: 96, borderRadius: 6 }} />
                  </div>
                  <Skeleton style={{ height: 24, width: 64, borderRadius: 9999 }} />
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
          <Activity size={20} />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AnimatePresence>
            {deposits.length > 0 ? (
              deposits.map((deposit) => (
                <motion.div
                  key={deposit.id || `${deposit.citizen_id}-${deposit.created_date}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: 16,
                    borderRadius: 12,
                    border: '1px solid #d1fae5',
                    background: 'linear-gradient(90deg, #ffffff, #d1fae5aa)',
                    cursor: 'default',
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      background: 'linear-gradient(to bottom right, #10b981, #14b8a6)',
                      borderRadius: '50%',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      boxShadow: '0 10px 15px rgba(16, 185, 129, 0.4)',
                    }}
                  >
                    <Trash2 size={24} color="white" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <User size={16} color="#6b7280" />
                      <span style={{ fontWeight: 600, color: '#111827' }}>
                        Citizen {deposit.citizen_id || 'Anonymous'}
                      </span>
                      <Badge style={wasteTypeColors[deposit.waste_type] || {}}>
                        {deposit.waste_type || 'unknown'}
                      </Badge>
                    </div>
                    <p style={{ fontSize: 14, color: '#4b5563' }}>
                      Deposited at Bin {deposit.bin_id || 'N/A'} •{' '}
                      {deposit.created_date
                        ? format(new Date(deposit.created_date), 'MMM d, HH:mm')
                        : 'N/A'}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Award size={16} color="#d97706" />
                    <span style={{ fontWeight: 700, color: '#b45309' }}>
                      +{deposit.points_earned || 0} pts
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '4rem 0',
                  color: '#6b7280',
                }}
              >
                <Trash2 size={48} style={{ margin: '0 auto 1rem' }} />
                <p>No recent deposits</p>
                <p style={{ fontSize: 14 }}>
                  Activity will appear here once citizens start using the bins
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
