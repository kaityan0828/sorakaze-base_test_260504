export default function CompanyPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Company</div>
          <h1 className="text-5xl font-serif font-bold text-white">運営会社</h1>
        </div>
      </div>

      {/* Content */}
      <section className="py-32 px-8 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-sky mb-8">Operating Company</div>
          <div className="text-4xl font-serif font-bold text-navy mb-8">KIPプランニング合同会社</div>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-navy text-white px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-navy-light hover:shadow-lg transition-all duration-350"
          >
            VIEW CORPORATE SITE
            <span>↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
