import {
  Layers,
  Server,
  PanelsTopLeft,
  Plug,
  Radio,
  CreditCard,
  Bot,
  Globe,
} from "lucide-react";

export const services = [
  [
    Layers,
    "Full stack web apps",
    "React interfaces, API services and database design.",
  ],
  [
    Server,
    "Backend APIs",
    "REST endpoints with authentication and permissions.",
  ],
  [
    PanelsTopLeft,
    "SaaS & admin dashboards",
    "Multi-tenant tools with role-specific views.",
  ],
  [
    Plug,
    "API integrations",
    "Connect external services through APIs and webhooks.",
  ],
  [
    Radio,
    "Real-time applications",
    "Live chat and status updates with Socket.IO.",
  ],
  [
    CreditCard,
    "Payment gateways",
    "Wallet top-ups and Razorpay payment events.",
  ],
  [
    Bot,
    "WhatsApp automation",
    "Chatbots, scheduled campaigns and agent routing.",
  ],
  [
    Globe,
    "Business websites",
    "Responsive sites for schools, clinics and local businesses.",
  ],
] as const;
