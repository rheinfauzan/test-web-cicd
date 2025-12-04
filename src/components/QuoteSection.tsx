const QuoteSection = () => {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Decorative quote mark */}
          <div className="flex justify-center">
            <svg
              className="w-16 h-16 text-primary opacity-50"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
            </svg>
          </div>

          {/* Quote text */}
          <blockquote className="space-y-6">
            <p className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-relaxed text-foreground">
              Kini giliran Anda menjadi pengusaha energi otomotif di desa atau kelurahan sendiri.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              Didampingi langsung oleh Manajemen AIS AKI Group hingga mandiri dan menghasilkan pendapatan{" "}
              <span className="text-primary font-semibold">setara atau melebihi UMR.</span>
            </p>
          </blockquote>

          {/* Decorative line */}
          <div className="flex justify-center">
            <div className="h-1 w-32 bg-primary rounded-full" />
          </div>
        </div>
      </div>

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full" />
        <div className="absolute top-40 right-20 w-3 h-3 bg-primary rounded-full" />
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-primary rounded-full" />
        <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-primary rounded-full" />
      </div>
    </section>
  );
};

export default QuoteSection;
