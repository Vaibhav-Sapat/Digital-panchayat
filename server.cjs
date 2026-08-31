var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var app = (0, import_express.default)();
var DEFAULT_PORT = Number(process.env.PORT || 3e3);
app.use(import_express.default.json());
var memoryApplications = [
  {
    id: "GP-2023-492",
    serviceType: "birth",
    title: "Birth Certificate Application",
    applicantName: "Rajesh Kumar",
    applicantContact: "+91 ******4321",
    village: "Pipliya Mandi",
    submittedAt: "October 12, 2023",
    updatedAt: "October 14, 2023",
    status: "processing",
    timeline: [
      {
        id: "1",
        title: "Application Submitted",
        timestamp: "Oct 12, 2023 \u2022 10:30 AM",
        description: "Application successfully received by the Gram Panchayat portal.",
        status: "completed"
      },
      {
        id: "2",
        title: "Document Verification",
        timestamp: "Oct 14, 2023 \u2022 02:15 PM",
        description: "Identity and supporting documents verified by the Secretary.",
        status: "completed"
      },
      {
        id: "3",
        title: "Processing",
        timestamp: "Currently Active",
        description: "Application is under review by the Sarpanch for final approval.",
        status: "current"
      },
      {
        id: "4",
        title: "Ready for Collection",
        timestamp: "Pending",
        description: "Certificate will be available for download or physical collection.",
        status: "pending"
      }
    ],
    data: {
      informantFirstName: "Rajesh",
      informantLastName: "Kumar",
      relationToChild: "father",
      mobileNumber: "9876544321",
      childFirstName: "Aarav",
      childLastName: "Kumar",
      gender: "male",
      dateOfBirth: "2023-10-08",
      placeOfBirth: "hospital",
      hospitalName: "Community Health Centre, Pipliya",
      villageName: "Pipliya Mandi",
      district: "Mandsaur",
      state: "Madhya Pradesh",
      fatherFullName: "Rajesh Kumar",
      fatherAadhar: "XXXX-XXXX-4321",
      motherFullName: "Sunita Devi",
      motherAadhar: "XXXX-XXXX-8899",
      permanentAddress: "House 42, Ward No. 3, Pipliya Mandi"
    },
    certificateNumber: "GP-BC-2023-00941"
  },
  {
    id: "GP-2024-108",
    serviceType: "death",
    title: "Death Certificate Application",
    applicantName: "Vikram Singh",
    applicantContact: "+91 ******7890",
    village: "Pindwara",
    submittedAt: "January 15, 2024",
    updatedAt: "January 18, 2024",
    status: "approved",
    timeline: [
      {
        id: "1",
        title: "Application Submitted",
        timestamp: "Jan 15, 2024 \u2022 11:00 AM",
        description: "Application received online.",
        status: "completed"
      },
      {
        id: "2",
        title: "Document Verification",
        timestamp: "Jan 16, 2024 \u2022 03:30 PM",
        description: "Medical certificate and crematorium slip verified.",
        status: "completed"
      },
      {
        id: "3",
        title: "Processing",
        timestamp: "Jan 17, 2024 \u2022 04:00 PM",
        description: "Approved by Panchayat Secretary.",
        status: "completed"
      },
      {
        id: "4",
        title: "Ready for Collection",
        timestamp: "Jan 18, 2024 \u2022 09:30 AM",
        description: "Official digital certificate generated and available for download.",
        status: "completed"
      }
    ],
    data: {
      deceasedFirstName: "Harish",
      deceasedLastName: "Singh",
      gender: "male",
      dateOfBirth: "1952-04-12",
      dateOfDeath: "2024-01-10",
      placeOfDeath: "residence",
      hospitalOrAddress: "Near Shiv Mandir, Main Road, Pindwara",
      villageName: "Pindwara",
      district: "Sirohi",
      state: "Rajasthan",
      informantFullName: "Vikram Singh",
      relationToDeceased: "Son",
      informantMobile: "9876547890",
      informantAadhar: "XXXX-XXXX-7890",
      informantAddress: "Pindwara, Sirohi"
    },
    certificateNumber: "GP-DC-2024-00108",
    approvedBy: "Sarpanch Ramesh Patel",
    approvalDate: "January 18, 2024"
  }
];
var memoryAnnouncements = [
  {
    id: "ann-1",
    title: "Gram Sabha Meeting Scheduled for next week.",
    date: "Oct 24, 2024",
    category: "meeting",
    content: "All village residents are cordially invited to attend the quarterly Gram Sabha meeting to discuss road repair works, water distribution, and agricultural subsidies.",
    isImportant: true
  },
  {
    id: "ann-2",
    title: "New guidelines for housing scheme applications released.",
    date: "Oct 20, 2024",
    category: "scheme",
    content: "Eligible families under Pradhan Mantri Awas Yojana can submit their updated document proofs at the Gram Panchayat office before the end of the month.",
    isImportant: false
  },
  {
    id: "ann-3",
    title: "Property tax payment deadline extended to Nov 30.",
    date: "Oct 15, 2024",
    category: "notice",
    content: "Citizens are notified that the last date for submitting local property and sanitation cess without penalty has been extended to November 30.",
    isImportant: false
  }
];
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Gram Panchayat Digital Portal", time: (/* @__PURE__ */ new Date()).toISOString() });
});
app.get("/api/applications", (req, res) => {
  res.json(memoryApplications);
});
app.get("/api/applications/:id", (req, res) => {
  const reqId = req.params.id.trim().toUpperCase();
  const appFound = memoryApplications.find((a) => a.id.toUpperCase() === reqId);
  if (!appFound) {
    return res.status(404).json({ error: "Application not found with Tracking ID: " + reqId });
  }
  res.json(appFound);
});
app.post("/api/applications", (req, res) => {
  const newApp = req.body;
  if (!newApp || !newApp.id) {
    return res.status(400).json({ error: "Invalid application payload" });
  }
  memoryApplications = [newApp, ...memoryApplications.filter((a) => a.id !== newApp.id)];
  res.status(201).json({ success: true, application: newApp });
});
app.patch("/api/applications/:id/status", (req, res) => {
  const reqId = req.params.id.trim().toUpperCase();
  const { status, note, officerName } = req.body;
  const index = memoryApplications.findIndex((a) => a.id.toUpperCase() === reqId);
  if (index === -1) {
    return res.status(404).json({ error: "Application not found" });
  }
  const existing = memoryApplications[index];
  const nowStr = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + " \u2022 " + (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const updatedTimeline = existing.timeline.map((t) => ({
    ...t,
    status: t.status === "current" ? "completed" : t.status
  }));
  let title = "Status Update";
  let desc = note || `Application status changed to ${status}`;
  if (status === "verification") {
    title = "Document Verification in Progress";
    desc = note || "Gram Panchayat staff are reviewing your submitted proofs.";
  } else if (status === "processing") {
    title = "Processing & Officer Review";
    desc = note || "Under review by Panchayat Secretary and Sarpanch.";
  } else if (status === "approved" || status === "ready") {
    title = "Certificate Ready for Collection / Download";
    desc = note || "Official digitally signed certificate has been issued.";
  } else if (status === "rejected") {
    title = "Application Rejected / Resubmission Required";
    desc = note || "Discrepancy found during verification. Please see remarks.";
  }
  updatedTimeline.push({
    id: String(Date.now()),
    title,
    timestamp: nowStr,
    description: desc,
    status: status === "approved" || status === "ready" ? "completed" : "current",
    officerNote: note
  });
  const updatedApp = {
    ...existing,
    status,
    updatedAt: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    timeline: updatedTimeline,
    ...status === "approved" && !existing.certificateNumber ? {
      certificateNumber: `GP-${existing.serviceType === "birth" ? "BC" : "DC"}-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e4 + Math.random() * 9e4)}`,
      approvedBy: officerName || "Sarpanch Ramesh Patel",
      approvalDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    } : {}
  };
  memoryApplications[index] = updatedApp;
  res.json({ success: true, application: updatedApp });
});
app.get("/api/announcements", (req, res) => {
  res.json(memoryAnnouncements);
});
app.post("/api/announcements", (req, res) => {
  const newAnn = {
    id: `ann-${Date.now()}`,
    title: req.body.title || "Official Notice",
    date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    category: req.body.category || "notice",
    content: req.body.content || "",
    isImportant: Boolean(req.body.isImportant)
  };
  memoryAnnouncements = [newAnn, ...memoryAnnouncements];
  res.status(201).json(newAnn);
});
app.get("/api/stats", (req, res) => {
  const total = memoryApplications.length;
  const pending = memoryApplications.filter((a) => a.status === "submitted" || a.status === "verification" || a.status === "processing").length;
  const approved = memoryApplications.filter((a) => a.status === "approved" || a.status === "ready").length;
  const rejected = memoryApplications.filter((a) => a.status === "rejected").length;
  res.json({ total, pending, approved, rejected });
});
app.post("/api/help-request", (req, res) => {
  const { name, contact, subject, message } = req.body;
  res.json({
    success: true,
    ticketId: `TKT-${Math.floor(1e5 + Math.random() * 9e5)}`,
    message: "Your query has been logged with the Gram Panchayat desk. Our representative will contact you shortly."
  });
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  const startListening = (port) => {
    const server = app.listen(port, "0.0.0.0", () => {
      console.log(`Gram Panchayat Server running on port ${port}`);
    });
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.warn(`Port ${port} is already in use. Trying port ${port + 1}...`);
        startListening(port + 1);
        return;
      }
      throw error;
    });
  };
  startListening(DEFAULT_PORT);
}
startServer();
//# sourceMappingURL=server.cjs.map
