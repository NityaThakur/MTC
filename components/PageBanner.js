export default function PageBanner({ title, image, alt = "" }) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-brand to-bright text-white">
      {image && (
        <>
          <img
            src={image}
            alt={alt}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-brand/50 to-black/30" />
        </>
      )}
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 ${image ? "py-24 sm:py-32 lg:py-40" : "py-14 sm:py-20"}`}
      >
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">{title}</h1>
        <div className="mt-5 h-1 w-16 rounded-full bg-soft" />
      </div>
    </section>
  );
}
