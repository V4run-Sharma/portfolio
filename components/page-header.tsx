export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
      <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
        {title}
      </h1>
      {description ? (
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-2xl sm:leading-snug">
          {description}
        </p>
      ) : null}
    </header>
  );
}
