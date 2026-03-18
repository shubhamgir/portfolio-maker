import PortfolioView from '@/components/PortfolioView';
import { notFound } from 'next/navigation';

export default async function PortfolioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // In production, fetch from backend API
  // We're using a fetch to the express backend
  const res = await fetch(`http://localhost:5000/api/portfolio/${id}`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    notFound();
  }

  const result = await res.json();
  const portfolioData = result.data;

  if (!portfolioData) {
    notFound();
  }

  return <PortfolioView portfolio={portfolioData} />;
}
