import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-body flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-4"></div>
        <p className="text-slate-600">Loading...</p>
      </div>

      <style jsx>{`
        :global(.bg-body) {
          background-color: #f5f7fc;
        }
        :global(.border-primary-500) {
          border-color: #1f4ed8;
        }
      `}</style>
    </div>
  );
}
