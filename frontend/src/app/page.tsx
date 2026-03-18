"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    githubUsername: '',
    linkedinUrl: '',
    leetcodeUsername: '',
    codeforcesHandle: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.githubUsername) {
      setError('GitHub username is required.');
      return;
    }

    setLoading(true);
    try {
      // In production, point to backend URL correctly
      const res = await fetch('http://localhost:5000/api/portfolio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate portfolio');
      }

      // Redirect to the generated portfolio page
      router.push(`/p/${data.data.id}`);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
      {/* Background ambient lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="z-10 text-center max-w-4xl mb-12 animate-float">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 mt-10">
          Supercharge Your Career with <br />
          <span className="text-gradient">AI Developer Portfolio Engine</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Generate a dynamic, anti-fragile, AI-powered portfolio in seconds by connecting your technical achievements. We analyze, you shine.
        </p>
      </div>

      <form 
        onSubmit={handleSubmit} 
        className="glass p-8 md:p-10 rounded-2xl w-full max-w-lg z-10 flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">GitHub Username <span className="text-pink-500">*</span></label>
          <input 
            type="text" 
            name="githubUsername"
            value={formData.githubUsername}
            onChange={handleInputChange}
            placeholder="e.g. torvalds"
            className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all text-white placeholder:text-gray-500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Codeforces Handle</label>
          <input 
            type="text" 
            name="codeforcesHandle"
            value={formData.codeforcesHandle}
            onChange={handleInputChange}
            placeholder="e.g. tourist"
            className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all text-white placeholder:text-gray-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">LeetCode Username</label>
          <input 
            type="text" 
            name="leetcodeUsername"
            value={formData.leetcodeUsername}
            onChange={handleInputChange}
            placeholder="e.g. lee215"
            className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all text-white placeholder:text-gray-500"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">LinkedIn URL</label>
          <input 
            type="text" 
            name="linkedinUrl"
            value={formData.linkedinUrl}
            onChange={handleInputChange}
            placeholder="https://linkedin.com/in/..."
            className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all text-white placeholder:text-gray-500"
          />
        </div>

        {error && (
          <div className="text-red-400 text-sm p-3 bg-red-400/10 border border-red-400/20 rounded-lg">
            {error}
          </div>
        )}

        <button 
          type="submit" 
          disabled={loading}
          className="w-full mt-2 py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95 animate-pulse-glow disabled:opacity-70 disabled:animate-none flex items-center justify-center"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Engine...
            </span>
          ) : (
            "Generate AI Portfolio"
          )}
        </button>
      </form>
    </main>
  );
}
