// server.js = what STARTS your server
import app from './app.js';
import connectDB from './config/database.js';
import listEndpoints from 'express-list-endpoints';

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(listEndpoints(app));
});