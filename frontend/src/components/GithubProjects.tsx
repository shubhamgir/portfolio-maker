"use client";

import React, { useEffect, useState } from 'react';
import { Star, GitFork, ExternalLink } from 'lucide-react';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
}

export default function GithubProjects({ username, fallbackRepos }: { username: string, fallbackRepos?: any[] }) {
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRepos() {
      if (!username) return;
      
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`);
        
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        
        const data = await res.json();
        
        // Filter out forks, sort by stars descending, limit to top 6
        const filtered = data
          .filter((repo: any) => !repo.fork)
          .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
          
        setRepos(filtered);
      } catch (err: any) {
        console.error("Error fetching GitHub repos:", err);
        // Anti-fragility: If rate-limited, fall back to backend cached response
        if (fallbackRepos && fallbackRepos.length > 0) {
          setRepos(fallbackRepos);
          setError(null);
        } else {
          setError(err.message || "Unknown error");
        }
      } finally {
        setLoading(false);
      }
    }
    
    fetchRepos();
  }, [username, fallbackRepos]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-8 h-8 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-400 glass rounded-xl border-red-500/20 bg-red-500/5">
        <p className="font-semibold">Unable to load projects</p>
        <p className="text-xs mt-2 opacity-70 max-w-md mx-auto truncate">{error}</p>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 glass rounded-xl border-white/5">
        <p className="font-semibold">No public repositories found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {repos.map((repo, idx) => (
        <div key={repo.id || repo.name || idx} className="glass p-6 rounded-xl border border-white/5 hover:border-blue-500/30 hover:-translate-y-1 transition-all group flex flex-col justify-between hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] bg-white/5 dark:bg-white/5">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">{repo.name}</h3>
              <div className="flex gap-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1 font-medium"><Star className="w-4 h-4 text-yellow-500" /> {repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork className="w-4 h-4" /> {repo.forks_count}</span>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm line-clamp-2 leading-relaxed">
              {repo.description || "No description provided."}
            </p>
          </div>
          
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/10 dark:border-white/10">
            <div>
              {repo.language && (
                <span className="text-xs font-semibold px-3 py-1 bg-black/5 dark:bg-white/10 text-gray-800 dark:text-gray-300 rounded-full">
                  {repo.language}
                </span>
              )}
            </div>
            
            <a 
              href={repo.html_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              View Project <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
