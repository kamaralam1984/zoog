"use client";

import { useState } from "react";
import { Mail, Inbox, Send, Star, Trash2, Archive, Plus, Search, Settings } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

const EMAILS = [
  { from: "Zoogel Team", subject: "Welcome to ZMail! Get started with your inbox", time: "10:30 AM", read: false, starred: true },
  { from: "TechVision HR", subject: "Interview scheduled for Senior Engineer position", time: "9:15 AM", read: false, starred: false },
  { from: "ZStartups Weekly", subject: "Top 10 Funded Startups This Week — AI edition", time: "8:00 AM", read: true, starred: false },
  { from: "GitHub Notifications", subject: "[zoogel/frontend] Pull request merged by contributor", time: "Yesterday", read: true, starred: false },
  { from: "ZNews Digest", subject: "Your daily digest: ISRO, AI Funding, Market Updates", time: "Yesterday", read: true, starred: true },
  { from: "Product Team", subject: "New ZSearch feature rollout — what to expect", time: "Mon", read: true, starred: false },
];

export default function ZMailPage() {
  const [activeFolder, setActiveFolder] = useState("Inbox");
  const [selectedEmail, setSelectedEmail] = useState<number | null>(null);

  const folders = [
    { name: "Inbox", icon: Inbox, count: 2 },
    { name: "Starred", icon: Star, count: 2 },
    { name: "Sent", icon: Send, count: 0 },
    { name: "Archive", icon: Archive, count: 0 },
    { name: "Trash", icon: Trash2, count: 0 },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden" style={{ height: "calc(100vh - 56px)" }}>
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-[#dadce0] flex flex-col p-4 gap-2">
          <button className="flex items-center gap-3 px-4 py-3 bg-[#1a73e8] text-white rounded-2xl font-medium hover:bg-[#1557b0] transition-colors mb-4">
            <Plus size={18} /> Compose
          </button>
          {folders.map(({ name, icon: Icon, count }) => (
            <button
              key={name}
              onClick={() => setActiveFolder(name)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeFolder === name ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"
              }`}
            >
              <Icon size={18} />
              <span className="flex-1 text-left">{name}</span>
              {count > 0 && <span className="bg-[#1a73e8] text-white text-xs px-2 py-0.5 rounded-full">{count}</span>}
            </button>
          ))}
        </aside>

        {/* Email list */}
        <div className="w-96 border-r border-[#dadce0] flex flex-col overflow-hidden bg-white">
          <div className="p-4 border-b border-[#dadce0]">
            <div className="flex items-center gap-2 bg-[#f8f9fa] rounded-xl px-3 py-2">
              <Search size={16} className="text-[#9aa0a6]" />
              <input placeholder="Search mail..." className="flex-1 text-sm outline-none bg-transparent text-[#202124] placeholder-[#9aa0a6]" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-[#f1f3f4]">
            {EMAILS.map((email, i) => (
              <button
                key={i}
                onClick={() => setSelectedEmail(i)}
                className={`w-full p-4 text-left hover:bg-[#f8f9fa] transition-colors ${selectedEmail === i ? "bg-[#e8f0fe]" : ""} ${!email.read ? "bg-white" : "bg-white"}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm ${!email.read ? "font-bold text-[#202124]" : "font-medium text-[#5f6368]"}`}>
                    {email.from}
                  </span>
                  <span className="text-xs text-[#9aa0a6]">{email.time}</span>
                </div>
                <p className={`text-sm truncate ${!email.read ? "font-semibold text-[#202124]" : "text-[#5f6368]"}`}>
                  {email.subject}
                </p>
                {email.starred && <Star size={12} className="text-[#f29900] fill-[#f29900] mt-1" />}
              </button>
            ))}
          </div>
        </div>

        {/* Email content */}
        <div className="flex-1 p-8 overflow-y-auto bg-white">
          {selectedEmail !== null ? (
            <div>
              <h2 className="text-2xl font-semibold text-[#202124] mb-4">{EMAILS[selectedEmail].subject}</h2>
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[#dadce0]">
                <div className="w-10 h-10 bg-[#1a73e8] rounded-full flex items-center justify-center text-white font-bold">
                  {EMAILS[selectedEmail].from[0]}
                </div>
                <div>
                  <p className="font-medium text-[#202124]">{EMAILS[selectedEmail].from}</p>
                  <p className="text-sm text-[#5f6368]">To: me</p>
                </div>
                <span className="ml-auto text-sm text-[#9aa0a6]">{EMAILS[selectedEmail].time}</span>
              </div>
              <p className="text-[#202124] leading-relaxed">
                Thank you for using ZMail, the smart email platform by Zoogel. This is a preview of the email content.
                ZMail provides a clean, fast, and powerful email experience integrated with the entire Zoogel ecosystem.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Mail size={64} className="text-[#dadce0] mb-4" />
              <p className="text-xl font-medium text-[#5f6368]">Select an email to read</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
