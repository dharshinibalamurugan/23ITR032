import React, { useEffect, useState } from 'react';

export default function NotificationsList() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => setNotifications(data.notifications || []))
      .catch(() => setNotifications([]));
  }, []);

  const toggleRead = (id, read) => {
    fetch(`/api/notifications/${id}/read`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ read })
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.notification) {
          setNotifications(list => list.map(n => (n.id === id ? data.notification : n)));
        }
      })
      .catch(() => {});
  };

  return (
    <div>
      <h3>Notifications</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notifications.map(n => (
          <li key={n.id} style={{ padding: 8, borderBottom: '1px solid #eee', opacity: n.read ? 0.6 : 1 }}>
            <div><strong>{n.type}</strong></div>
            <div>{n.message}</div>
            <div style={{ fontSize: 12, color: '#666' }}>{new Date(n.timestamp).toLocaleString()}</div>
            <div style={{ marginTop: 6 }}>
              <button onClick={() => toggleRead(n.id, !n.read)}>
                {n.read ? 'Mark unread' : 'Mark read'}
              </button>
            </div>
          </li>
        ))}
        {notifications.length === 0 && <li style={{ padding: 20, color: '#666' }}>No notifications</li>}
      </ul>
    </div>
  );
}