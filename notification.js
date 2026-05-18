const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

let notifications = [
  { id: uuidv4(), type: 'result', message: 'Mid-sem results published', timestamp: new Date().toISOString(), read: false },
  { id: uuidv4(), type: 'result', message: 'Project review', timestamp: new Date().toISOString(), read: false },
  { id: uuidv4(), type: 'event',  message: 'Tech-fest', timestamp: new Date().toISOString(), read: true }
];

// Simple GET - return all notifications
router.get('/api/notifications', (req, res) => {
  return res.status(200).json({ status: 200, notifications });
});

// Simple PATCH - set read/unread
router.patch('/api/notifications/:id/read', (req, res) => {
  const id = req.params.id;
  const read = !!req.body.read;
  const n = notifications.find(x => x.id === id);
  if (!n) return res.status(404).json({ status: 404, error: 'Not found' });
  n.read = read;
  return res.status(200).json({ status: 200, notification: n });
});

module.exports = router;