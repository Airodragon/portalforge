import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { ArrowLeft, Zap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-6">
          <Zap className="w-6 h-6 text-indigo-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">404</h1>
        <p className="text-gray-500 mb-8">
          This portal doesn&apos;t exist or may have been deleted.
        </p>
        <Link
          href="/"
          className={buttonVariants({ size: 'lg' }) + ' bg-indigo-600 hover:bg-indigo-700 text-white'}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to PortalForge
        </Link>
      </div>
    </div>
  );
}
