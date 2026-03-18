"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const portfolio_1 = __importDefault(require("./routes/portfolio"));
const feedback_1 = __importDefault(require("./routes/feedback"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/portfolio', portfolio_1.default);
app.use('/api/feedback', feedback_1.default);
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend is running' });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
