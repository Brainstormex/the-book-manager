export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#f0fdfa_0%,_#f8fafc_45%,_#eef2ff_100%)]">
      {children}
    </div>
  );
}
