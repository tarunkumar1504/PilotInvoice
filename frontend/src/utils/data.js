
import { BarChart2, FileText, Mail, Sparkles } from "lucide-react";
import {
  LayoutDashboard,
  Plus,
  Users,
} from "lucide-react";

export const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Invoice Creation",
    description:
      "Paste any text, email, or receipt, and let our AI instantly generate a complete, professional invoice.",
  },
  {
    icon: BarChart2,
    title: "AI-Powered Dashboard",
    description:
      "Get smart, actionable insights about your business finances, generated automatically.",
  },
  {
    icon: Mail,
    title: "Smart Reminders",
    description:
      "Automatically generate polite and effective payment reminder emails for overdue invoices.",
  },
  {
    icon: FileText,
    title: "Easy Invoice Management",
    description:
      "Easily manage all your invoices, track payments, and send reminders for overdue payments.",
  },
];


export const TESTIMONIALS = [
  {
    quote:
      " Pilot Invoice makes managing my freelance payments so much easier. I can create detailed invoices in minutes and focus more on growing my business instead of paperwork!",
    author: "Rahul Sharma",
    title: "Freelance Web Developer",
    avatar: "https://placehold.co/100x100/000000/ffffff?text=RS",
  },
  {
    quote:
      "Creating invoices used to be a boring, time-consuming task. Now everything is organized, calculations are effortless, and sending professional invoices takes just a few clicks!",
    author: "Priya Malhotra",
    title: "Digital Marketing Consultant",
    avatar: "https://placehold.co/100x100/000000/ffffff?text=PM",
  },
  {
    quote:
      "As a content creator, I work with multiple clients every month.Pilot Invoice helps me keep my billing simple, accurate, and professional without wasting hours on manual calculations.",
    author: "Karan Bedi",
    title: "Independent Content Creator",
    avatar: "https://placehold.co/100x100/000000/ffffff?text=KB",
  },
  {
    quote:
      "I needed a straightforward invoicing solution for my growing business, and Pilot Invoice fits perfectly. The clean interface and quick invoice creation make my daily work much smoother!",
    author: "Neha Kapoor",
    title: "Small Business Entrepreneur",
    avatar: "https://placehold.co/100x100/000000/ffffff?text=NK",
  },
];


export const FAQS = [
  {
    question: "How does BillPilot AI invoice generation work?",
    answer:
      "Simply enter or paste your invoice details, such as client information, services, quantities, and prices. BillPilot helps you create a professional invoice quickly, reducing manual work and saving time."
  },
  {
    question: "Is BillPilot free to use?",
    answer:
      "BillPilot is designed to make invoicing simple and accessible. Check the available features and pricing details on our website to see which options are currently offered."
  },
  {
    question: "Do I need billing experience to use BillPilot?",
    answer:
      "Not at all! BillPilot is designed with a simple, user-friendly interface. You can enter your invoice details, review the calculations, and generate professional invoices without needing advanced accounting knowledge."
  },
  {
    question: "Can I customize my invoices in BillPilot?",
    answer:
      "Yes, you can add client details, business information, invoice items, taxes, discounts, payment terms, and additional notes wherever these options are supported by your invoice editor."
  },
  {
    question: "Who created BillPilot?",
    answer:
      "BillPilot is a project built to simplify invoice creation and make everyday billing easier for freelancers, independent professionals, and small businesses."
  },
  {
    question: "How can I update my account information?",
    answer:
      "You can update your account information from the Profile or Account Settings section, where available. Make sure to save your changes after editing your details."
  }
];


// Navigation items configuration
export const NAVIGATION_MENU = [
  { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
  { id: "invoices", name: "Invoices", icon: FileText },
  { id: "invoices/new", name: "Create Invoice", icon: Plus },
  { id: "profile", name: "Profile", icon: Users },
];