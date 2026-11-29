export function Footer() {
  return (
    <footer className="border-border border-t">
      <div className="text-muted-foreground mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-8 text-sm sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} ShopPulse. All rights reserved.</p>
        <p>Built with Next.js, Tailwind CSS, and shadcn/ui.</p>
      </div>
    </footer>
  );
}
