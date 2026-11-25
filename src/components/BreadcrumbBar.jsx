import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function BreadcrumbBar({ items = [], rightContent = null }) {
  return (
    <div className="border-b border-[#E5D7BA]/80 bg-[#FAF5E6]/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[#007889]">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#CA431C]"
          >
            <Home className="h-3.5 w-3.5 text-[#007889]" />
            <span>Trang chủ</span>
          </Link>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                <span className="text-[#007889]/50">/</span>
                {isLast || !item.path ? (
                  <span className="font-semibold text-[#1B3F8D]">{item.label}</span>
                ) : (
                  <Link
                    to={item.path}
                    className="transition-colors hover:text-[#CA431C]"
                  >
                    {item.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        {rightContent && <div className="text-xs">{rightContent}</div>}
      </div>
    </div>
  );
}
