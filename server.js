const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/insuranceDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const policySchema = new mongoose.Schema({
  holderName: { type: String, required: true },
  policyType: { type: String, required: true },
  premium: { type: Number, required: true },
  startDate: String,
  endDate: String,
});

const claimSchema = new mongoose.Schema({
  policyId: { type: mongoose.Schema.Types.ObjectId, ref: "Policy", required: true },
  claimAmount: { type: Number, required: true },
  reason: { type: String, required: true },
  status: { type: String, default: "Pending" },
  date: { type: String, default: () => new Date().toISOString().split("T")[0] },
});

const Policy = mongoose.model("Policy", policySchema);
const Claim = mongoose.model("Claim", claimSchema);

app.get("/policies", async (req, res) => {
  try {
    const policies = await Policy.find();
    res.json(policies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/policies", async (req, res) => {
  try {
    const policy = await Policy.create(req.body);
    res.status(201).json(policy);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete("/policies/:id", async (req, res) => {
  try {
    const policy = await Policy.findByIdAndDelete(req.params.id);
    if (!policy) return res.status(404).json({ error: "Policy not found" });
    await Claim.deleteMany({ policyId: req.params.id });
    res.json({ message: "Policy and related claims deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/claims", async (req, res) => {
  try {
    const claims = await Claim.find().populate("policyId", "holderName policyType");
    res.json(claims);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/claims", async (req, res) => {
  try {
    const policy = await Policy.findById(req.body.policyId);
    if (!policy) return res.status(404).json({ error: "Policy not found" });
    const claim = await Claim.create(req.body);
    res.status(201).json(claim);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch("/claims/:id", async (req, res) => {
  try {
    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!claim) return res.status(404).json({ error: "Claim not found" });
    res.json(claim);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
