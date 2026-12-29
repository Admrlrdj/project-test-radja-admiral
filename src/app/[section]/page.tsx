import Link from "next/link";
import { notFound } from "next/navigation";

const VALID_SECTIONS: Record<string, string> = {
  work: "Work",
  about: "About",
  services: "Services",
  careers: "Careers",
  contact: "Contact",
};

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const title = VALID_SECTIONS[section];

  if (!title) {
    notFound();
  }

  return (
    <main className="flex-1 bg-white pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-base text-neutral-600">
          Coming soon. This route exists to verify active menu navigation for{" "}
          {title}.
        </p>
        <Link
          href="/ideas"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C94A00] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#a93d00]"
        >
          View Ideas Articles
        </Link>
      </div>
    </main>
  );
}
