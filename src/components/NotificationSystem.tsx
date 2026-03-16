import React, { useEffect } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';

export const NotificationSystem: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const { notifications } = state.ui;

  return (
    <div style={styles.container}>
      {notifications.map((notif) => (
        <NotificationItem key={notif.id} notification={notif} dispatch={dispatch} />
      ))}
    </div>
  );
};

const NotificationItem: React.FC<{ notification: any; dispatch: any }> = ({ notification, dispatch }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
    }, 4000);
    return () => clearTimeout(timer);
  }, [notification.id, dispatch]);

  const getIcon = () => {
    switch (notification.type) {
      case 'success': return <i className="fas fa-check-circle" style={{ color: 'var(--success)' }}></i>;
      case 'error': return <i className="fas fa-exclamation-circle" style={{ color: 'var(--danger)' }}></i>;
      case 'info':
      default: return <i className="fas fa-info-circle" style={{ color: 'var(--primary)' }}></i>;
    }
  };

  const getBgColor = () => {
    switch (notification.type) {
      case 'success': return 'var(--success-bg)';
      case 'error': return 'var(--danger-bg)';
      case 'info':
      default: return 'var(--primary-light)';
    }
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'success': return 'var(--success)';
      case 'error': return 'var(--danger)';
      case 'info':
      default: return 'var(--primary)';
    }
  };

  return (
    <div className="animate-fade-in glass" style={{
      ...styles.notification,
      backgroundColor: 'var(--bg-secondary)',
      borderLeft: `4px solid ${getBorderColor()}`,
    }}>
      <div style={{ ...styles.iconContainer, background: getBgColor() }}>
        {getIcon()}
      </div>
      <p style={styles.message}>{notification.message}</p>
      <button 
        style={styles.closeBtn} 
        onClick={() => dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id })}
      >
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed' as const,
    bottom: '24px',
    right: '24px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '12px',
    pointerEvents: 'none' as const, // Let clicks pass through if we add full wrapper, but we want buttons clickable
  },
  notification: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-md)',
    width: '320px',
    pointerEvents: 'auto' as const,
  },
  iconContainer: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '12px',
    fontSize: '1rem',
  },
  message: {
    flex: 1,
    fontSize: '0.95rem',
    fontWeight: 500,
    color: 'var(--text-primary)',
    margin: 0,
  },
  closeBtn: {
    marginLeft: '12px',
    color: 'var(--text-muted)',
    fontSize: '1rem',
    padding: '4px',
  },
};
