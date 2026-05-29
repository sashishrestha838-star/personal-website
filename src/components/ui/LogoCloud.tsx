const logos = ["Northline", "EduPath", "ClinicPro", "Vista Realty", "ScaleLab"];

export function LogoCloud() {
  return (
    <div aria-label="Trusted by businesses" className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {logos.map((logo) => (
        <div
          key={logo}
          className="flex h-14 items-center justify-center rounded-[8px] border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-500 shadow-sm"
        >
          {logo}
        </div>
      ))}
    </div>
  );
}
