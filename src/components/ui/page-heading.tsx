export function PageHeading({
  title,
  description,
  className = "mb-10",
}: {
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h1 className="font-heading text-2xl leading-[1.375] font-semibold text-heading">
        {title}
      </h1>
      <p className="mt-3.5 text-base leading-relaxed md:text-lg">
        {description}
      </p>
    </div>
  );
}
