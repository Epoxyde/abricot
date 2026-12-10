export function PageHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10">
      <h1 className="font-heading text-2xl leading-[1.375] font-semibold text-heading">
        {title}
      </h1>
      <p className="mt-3.5 text-base leading-relaxed md:text-lg">
        {description}
      </p>
    </div>
  );
}
