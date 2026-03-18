"use client";

import React from 'react';

import { ThemeToggle } from './ThemeToggle';
import GithubProjects from './GithubProjects';
import { Github, Linkedin, Code2, Trophy, Star, GitFork } from 'lucide-react';

const getCodeforcesRankColor = (rank?: string) => {
  if (!rank) return 'text-white';
  const r = rank.toLowerCase();
  if (r.includes('newbie')) return 'text-gray-400';
  if (r.includes('pupil')) return 'text-green-400';
  if (r.includes('specialist')) return 'text-cyan-400';
  if (r.includes('expert')) return 'text-blue-500';
  if (r.includes('candidate master')) return 'text-purple-500';
  if (r.includes('master')) return 'text-orange-400';
  if (r.includes('grandmaster')) return 'text-red-500';
  return 'text-white';
};

export default function PortfolioView({ portfolio }: { portfolio: any }) {
  const user = portfolio.user;
  const bio = portfolio.bio;
  const projects = portfolio.projects || [];
  const skills = portfolio.skills || { languages: [], frameworks: [], other: [] };
  const aiInsights = portfolio.aiInsights || { strengths: [], weaknesses: [], usp: "", recruiterMessage: "" };
  const score = portfolio.score || 0;
  const rawStats = portfolio.rawStats || {};

  return (
    <div className="min-h-screen font-sans">
      
      {/* Navbar Minimal */}
      <nav className="fixed w-full z-50 glass border-b-0 backdrop-blur-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          {user.githubUsername}.dev
        </h1>
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 rounded-full text-sm font-semibold shadow-[0_0_10px_rgba(74,222,128,0.2)]">
            AI Score: {score}/100
          </div>
          <ThemeToggle />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 flex flex-col items-center justify-center min-h-[70vh] text-center overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 relative z-10 w-full max-w-4xl mx-auto">
          Software Engineer <br/> 
          <span className="text-gradient hover:scale-105 transition-transform inline-block mt-2">
            AI-Verified Profile
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto relative z-10 font-light leading-relaxed">
          {bio}
        </p>

        <div className="mt-10 flex gap-4 flex-wrap justify-center z-10 w-full max-w-3xl mx-auto">
          <a href={`https://github.com/${user.githubUsername}`} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-all flex items-center gap-2 group hover:shadow-lg hover:shadow-white/20">
            <Github className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" /> GitHub
          </a>
          {user.linkedinUrl && (
            <a href={user.linkedinUrl} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl glass hover:bg-white/10 transition-all font-semibold flex items-center gap-2 group hover:border-[#0A66C2]/50">
              <Linkedin className="w-5 h-5 text-[#0A66C2] group-hover:-translate-y-0.5 transition-transform" /> LinkedIn
            </a>
          )}
          {user.leetcodeHandle && (
            <a href={`https://leetcode.com/u/${user.leetcodeHandle}`} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl bg-[#FFA116]/10 text-[#FFA116] border border-[#FFA116]/30 hover:bg-[#FFA116]/20 transition-all font-semibold flex items-center gap-2 group hover:shadow-lg hover:shadow-[#FFA116]/20">
              <Code2 className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" /> LeetCode
            </a>
          )}
          {user.codeforcesHandle && (
            <a href={`https://codeforces.com/profile/${user.codeforcesHandle}`} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-all font-semibold flex items-center gap-2 group hover:shadow-lg hover:shadow-red-500/20">
              <Trophy className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" /> Codeforces
            </a>
          )}
        </div>
      </section>

      {/* Unique Selling Proposition */}
      <section className="px-6 py-10 max-w-5xl mx-auto">
        <div className="glass p-8 rounded-2xl border-l-4 border-l-purple-500 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full group-hover:scale-150 transition-transform duration-500" />
          <h3 className="text-purple-400 font-bold uppercase tracking-widest text-sm mb-3">AI Unique Selling Proposition</h3>
          <p className="text-2xl font-medium leading-relaxed relative z-10">
            "{aiInsights.usp}"
          </p>
        </div>
      </section>

      {/* Recruiter / Insights Grid */}
      <section className="px-6 py-20 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Recruiter Note */}
        <div className="glass p-8 rounded-2xl flex flex-col justify-between hover:border-blue-500/30 transition-colors">
          <div>
            <h3 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Why Hire This Candidate?</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              {aiInsights.recruiterMessage}
            </p>
          </div>
          <div className="mt-8 flex gap-2 flex-wrap">
            {aiInsights.strengths.map((str: string, i: number) => (
              <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                {str}
              </span>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="glass p-8 rounded-2xl border border-white/5">
          <h3 className="font-bold uppercase tracking-widest text-sm mb-6 text-gray-400">Technical Arsenal</h3>
          
          <div className="mb-6">
            <h4 className="text-xs text-gray-500 uppercase font-semibold mb-2">Languages</h4>
            <div className="flex flex-wrap gap-2">
              {skills.languages?.map((s: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-blue-500/10 text-blue-300 rounded-md text-sm border border-blue-500/20">{s}</span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs text-gray-500 uppercase font-semibold mb-2">Frameworks & Tools</h4>
            <div className="flex flex-wrap gap-2">
              {skills.frameworks?.map((s: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-purple-500/10 text-purple-300 rounded-md text-sm border border-purple-500/20">{s}</span>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* Competitive Programming Real Data */}
      {(rawStats.leetcode || rawStats.codeforces) && (
        <section className="px-6 pb-20 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {rawStats.leetcode && (
            <div className="glass p-8 rounded-2xl border border-[#FFA116]/20 bg-[#FFA116]/5 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(255,161,22,0.1)] transition-shadow">
              <h3 className="text-[#FFA116] font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2"><Code2 className="w-4 h-4" /> LeetCode Statistics</h3>
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <div className="text-4xl font-extrabold text-white">{rawStats.leetcode.totalSolved}</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Total Solved</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-white">{rawStats.leetcode.ranking}</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Ranking</div>
                </div>
              </div>
              {/* Difficulty Breakdown */}
              <div className="flex gap-2 w-full mt-2">
                 <div className="flex-1 glass text-center py-2 rounded-lg border-green-500/20">
                   <div className="text-green-400 font-bold">{rawStats.leetcode.easySolved ?? 0}</div><div className="text-[10px] text-gray-500 uppercase">Easy</div>
                 </div>
                 <div className="flex-1 glass text-center py-2 rounded-lg border-yellow-500/20">
                   <div className="text-yellow-400 font-bold">{rawStats.leetcode.mediumSolved ?? 0}</div><div className="text-[10px] text-gray-500 uppercase">Med</div>
                 </div>
                 <div className="flex-1 glass text-center py-2 rounded-lg border-red-500/20">
                   <div className="text-red-400 font-bold">{rawStats.leetcode.hardSolved ?? 0}</div><div className="text-[10px] text-gray-500 uppercase">Hard</div>
                 </div>
              </div>
            </div>
          )}
          {rawStats.codeforces && (
            <div className="glass p-8 rounded-2xl border border-red-500/20 bg-red-500/5 flex flex-col justify-between hover:shadow-[0_0_30px_rgba(239,68,68,0.1)] transition-shadow">
              <h3 className="text-red-400 font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2"><Trophy className="w-4 h-4" /> Codeforces Statistics</h3>
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <div className={`text-4xl font-extrabold capitalize ${getCodeforcesRankColor(rawStats.codeforces.rank)}`}>
                    {rawStats.codeforces.rank}
                  </div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Current Tier ({rawStats.codeforces.rating})</div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-white">{rawStats.codeforces.contestsCount}</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Contests</div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Auto-filled Projects */}
      <section className="px-6 py-20 bg-secondary/30 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
            Highlighted Projects 
            <span className="text-xs font-normal px-2 py-1 bg-white/10 rounded-full text-gray-400">Auto-synced</span>
          </h2>
          
          <GithubProjects username={user.githubUsername} fallbackRepos={rawStats?.github?.repos} />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 text-sm border-t border-white/5">
        Generated by AI Developer Portfolio Engine • Anti-fragile system
      </footer>

    </div>
  );
}
