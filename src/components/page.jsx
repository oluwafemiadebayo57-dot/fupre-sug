export default function PageHeader({ title, subtitle, icon: Icon }) {
  return (
    <div className="relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-fupre-navy to-black text-white pt-16 pb-24 px-4 rounded-b-[3rem] shadow-xl overflow-hidden mb-10">
      {/* Animated Glowing Orbs */}
      <div className="absolute top-0 left-10 w-64 h-64 bg-fupre-gold rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 animate-pulse delay-700"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {Icon && (
          <div className="flex justify-center mb-4">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl ring-1 ring-white/20">
              <Icon size={40} className="text-fupre-gold" />
            </div>
          </div>
        )}
        <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tight drop-shadow-lg">
          {title}
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
  );
}