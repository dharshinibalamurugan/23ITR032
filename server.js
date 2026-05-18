const express = require('express');
const cors = require('cors');
const notificationsRouter = require('./routes/notifications');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/', notificationsRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Notifications API running on http://localhost:${PORT}`));

