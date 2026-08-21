import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center text-brand-cyan shadow-glow-sm">
        <Compass className="w-8 h-8 animate-spin-slow" />
      </div>
      
      <div className="space-y-2">
        <h1 className="text-4xl font-black text-white">404 — Page Not Found</h1>
        <p className="text-xs text-brand-muted max-w-sm mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Link to="/">
          <Button variant="secondary" size="md" icon={Home}>
            Home
          </Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="gradient" size="md">
            Go to Campaign Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
