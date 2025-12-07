
import { connectDB } from "./config/db.js";
import app from "./app.js";

connectDB();

app.listen(process.env.PORT || 4000, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});