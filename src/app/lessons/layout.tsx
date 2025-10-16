import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function LessonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
        <Link href="/" className="flex items-center text-primary hover:underline mb-4">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Dashboard
        </Link>
        {children}
    </>
  );
}
