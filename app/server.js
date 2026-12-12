import express from 'express';
import {handleGlobalError} from "./middleware/global-error.middleware.js";
import {initController} from "./controller/index.js";
import {initPassport} from "./service/aaa/passport.service.js";

const app = express();
const PORT = process.env.PORT || 3000;

initPassport();

app.use(express.json());

initController(app)

handleGlobalError(app)

app.get('/', (req, res) => {
  res.json({message: 'Express with Babel is running!'});
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

