import React, { useEffect, useState } from 'react';

export interface NotificationItem {
  id: string;
  text: string;
  type: 'rings' | 'levelup' | 'streak' | 'success' | 'error';
  x?: number;
  y?: number;
}

interface NotificationProps {
  notifications: NotificationItem[];
  onDismiss: (id: string) => void;
}

export function Notification({ notifications, onDismiss }: NotificationProps) {
  return (
    <>
      {notifications.map((n) => (
        <NotificationEntry key={n.id} item={n} onDismiss={onDismiss} />
      ))}
    </>
  );
}

function NotificationEntry({ item, onDismiss }: { item: NotificationItem; onDismiss: (id: string) => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss(item.id), 300);
    }, 1400);
    return () => clearTimeout(timer);
  }, [item.id, onDismiss]);

  if (item.type === 'rings') {
    return (
      <div
        className="ring-notification"
        style={{
          left: item.x ? `${item.x}px` : '50%',
          top: item.y ? `${item.y}px` : '30%',
          transform: item.x ? 'none' : 'translateX(-50%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      >
        {item.text}
      </div>
    );
  }

  if (item.type === 'levelup') {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9998,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      >
        <div className="animate-level-up" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚡</div>
          <div
            style={{
              fontSize: '3rem',
              fontWeight: 900,
              color: 'var(--color-secondary)',
              textShadow: '0 0 30px var(--color-secondary)',
              letterSpacing: '0.1em',
            }}
          >
            LEVEL UP!
          </div>
          <div style={{ color: 'var(--color-primary)', fontSize: '1.2rem', marginTop: '0.5rem' }}>
            {item.text}
          </div>
        </div>
      </div>
    );
  }

  const colors: Record<string, string> = {
    streak: 'var(--color-danger)',
    success: 'var(--color-success)',
    error: 'var(--color-danger)',
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        background: 'var(--bg-card)',
        border: `1px solid ${colors[item.type] || 'var(--color-primary)'}`,
        borderRadius: '8px',
        padding: '0.75rem 1.25rem',
        color: colors[item.type] || 'var(--color-primary)',
        fontWeight: 700,
        zIndex: 9997,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.3s',
        maxWidth: '300px',
      }}
    >
      {item.text}
    </div>
  );
}

let globalNotifyFn: ((text: string, type: NotificationItem['type'], x?: number, y?: number) => void) | null = null;

export function setGlobalNotify(fn: (text: string, type: NotificationItem['type'], x?: number, y?: number) => void) {
  globalNotifyFn = fn;
}

export function notify(text: string, type: NotificationItem['type'] = 'rings', x?: number, y?: number) {
  if (globalNotifyFn) globalNotifyFn(text, type, x, y);
}
