export default function Footer() {
  return (
    <footer className="bg-glass border-t border-glass-border backdrop-blur-2xl py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-secondary text-sm">
            © 2026 MD Rifat Al Faisal. All rights reserved.
          </p>
          <p className="text-muted text-xs">
            Designed with Apple-inspired Glassmorphism &bull; Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
