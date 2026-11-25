import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PlaceholderPage({ title, description }) {
  return (
    <div className="paper-texture flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007889]">
        THẠCH LOAN HOA TÍCH
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#263754]">{description}</p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#CA431C] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#AE3715]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Quay lại Trang chủ</span>
      </Link>
    </div>
  );
}
