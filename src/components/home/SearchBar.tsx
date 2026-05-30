"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Mic, Camera, X, ImagePlus } from "lucide-react";
import { SEARCH_CATEGORIES } from "@/lib/utils";

const SUGGESTIONS = [
  "top AI startups in India 2025",
  "best open source software tools",
  "latest technology news today",
  "startup funding rounds this week",
  "best companies to work for",
  "machine learning frameworks comparison",
  "India space missions ISRO 2025",
  "trending software products",
];

export default function SearchBar({ large = false }: { large?: boolean }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Web");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [listening, setListening] = useState(false);
  const [imageModal, setImageModal] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const router = useRouter();

  useEffect(() => {
    if (query.length > 1) {
      const filtered = SUGGESTIONS.filter((s) =>
        s.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 6));
    } else if (focused && query.length === 0) {
      setSuggestions(SUGGESTIONS.slice(0, 6));
    } else {
      setSuggestions([]);
    }
  }, [query, focused]);

  const handleSearch = (q = query) => {
    if (!q.trim()) return;
    router.push(`/zsearch?q=${encodeURIComponent(q.trim())}&type=${activeCategory.toLowerCase()}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") {
      setFocused(false);
      setSuggestions([]);
    }
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Voice search not supported in this browser.");
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "en-IN";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onstart = () => setListening(true);
    rec.onresult = (e: any) => {
      const transcript = Array.from(e.results).map((r: any) => r[0].transcript).join("");
      setQuery(transcript);
      if (e.results[e.results.length - 1].isFinal) {
        setListening(false);
        handleSearch(transcript);
      }
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
  };

  const handleImageFile = (file: File) => {
    setImageModal(false);
    const name = file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
    router.push(`/zsearch?q=${encodeURIComponent(name)}&type=images`);
  };

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleImageFile(file);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Category tabs */}
      {large && (
        <div className="flex items-center justify-center gap-1 mb-3 overflow-x-auto pb-1 scrollbar-hide">
          {SEARCH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? "bg-[#e8f0fe] text-[#1a73e8]"
                  : "text-[#5f6368] hover:bg-[#f1f3f4]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Search input */}
      <div className="relative">
        <div
          className={`flex items-center gap-3 bg-white rounded-full px-5 py-3 border transition-all duration-200 ${
            focused
              ? "border-[#1a73e8] shadow-[0_4px_24px_rgba(26,115,232,0.15)]"
              : "border-[#dadce0] search-shadow"
          } ${large ? "py-5" : "py-3.5"}`}
        >
          <Search size={large ? 22 : 18} className="text-[#9aa0a6] shrink-0" />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onKeyDown={handleKeyDown}
            placeholder={large ? "Search the web, businesses, software, startups..." : "Search Zoogel"}
            className={`flex-1 outline-none bg-transparent text-[#202124] placeholder-[#9aa0a6] ${
              large ? "text-lg" : "text-sm"
            }`}
            autoComplete="off"
          />

          {query && (
            <button onClick={() => setQuery("")} className="text-[#9aa0a6] hover:text-[#5f6368]">
              <X size={18} />
            </button>
          )}

          <div className="w-px h-5 bg-[#dadce0]" />

          <button
            onClick={handleVoiceSearch}
            className={`transition-colors relative ${listening ? "text-[#ea4335]" : "text-[#1a73e8] hover:text-[#1557b0]"}`}
            aria-label="Voice search"
            title={listening ? "Listening… click to stop" : "Search by voice"}
          >
            <Mic size={large ? 22 : 18} />
            {listening && (
              <span className="absolute -inset-2 rounded-full animate-ping bg-[#ea4335]/20 pointer-events-none" />
            )}
          </button>

          <button
            onClick={() => setImageModal(true)}
            className="text-[#1a73e8] hover:text-[#1557b0] transition-colors"
            aria-label="Image search"
            title="Search by image"
          >
            <Camera size={large ? 22 : 18} />
          </button>
        </div>

        {/* Suggestions dropdown */}
        {focused && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-2xl border border-[#dadce0] overflow-hidden z-50">
            {suggestions.map((suggestion, i) => (
              <button
                key={i}
                onMouseDown={() => { setQuery(suggestion); handleSearch(suggestion); }}
                className="w-full flex items-center gap-3 px-5 py-3 hover:bg-[#f8f9fa] text-left transition-colors"
              >
                <Search size={16} className="text-[#9aa0a6] shrink-0" />
                <span className="text-sm text-[#202124]">{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search buttons */}
      {large && (
        <div className="flex items-center justify-center gap-3 mt-5">
          <button
            onClick={() => handleSearch()}
            className="px-6 py-2.5 bg-[#f8f9fa] hover:bg-[#e8eaed] text-[#3c4043] text-sm font-medium rounded-md transition-colors border border-transparent hover:border-[#dadce0]"
          >
            Zoogel Search
          </button>
          <button
            onClick={() => handleSearch()}
            className="px-6 py-2.5 bg-[#f8f9fa] hover:bg-[#e8eaed] text-[#3c4043] text-sm font-medium rounded-md transition-colors border border-transparent hover:border-[#dadce0]"
          >
            I&apos;m Feeling Lucky
          </button>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageFile(f); }}
      />

      {/* Image search modal */}
      {imageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setImageModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#202124]">Search by image</h3>
              <button onClick={() => setImageModal(false)} className="text-[#9aa0a6] hover:text-[#5f6368]">
                <X size={20} />
              </button>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleImageDrop}
              onClick={() => fileRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
                dragOver ? "border-[#1a73e8] bg-[#e8f0fe]" : "border-[#dadce0] hover:border-[#1a73e8] hover:bg-[#f8f9fa]"
              }`}
            >
              <ImagePlus size={40} className="mx-auto mb-3 text-[#9aa0a6]" />
              <p className="text-sm font-medium text-[#202124]">Drag & drop an image here</p>
              <p className="text-xs text-[#9aa0a6] mt-1">or click to upload</p>
            </div>

            <p className="text-xs text-center text-[#9aa0a6] mt-4">
              Supported: JPG, PNG, GIF, WebP
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
