'use client';

import Link from "next/link";
import { getFooterData } from "@/lib/data";
import { useEffect, useState } from "react";

export default function Footer() {
  const [footerData, setFooterData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      async function loadData() {
          const data = await getFooterData();
          setFooterData(data);
          setLoading(false);
      }
      loadData();
  }, []);

  if (loading) {
      return <footer className="mt-auto border-t py-6 md:py-0"></footer>;
  }

  const { copyright, poweredBy } = footerData;
  return (
    <footer className="mt-auto border-t py-6 md:py-0">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row">
        <p>{copyright}</p>
        <div className="flex items-center gap-4">
            <Link href={poweredBy.href} className="hover:text-foreground">
                {poweredBy.text}
            </Link>
        </div>
      </div>
    </footer>
  );
}
