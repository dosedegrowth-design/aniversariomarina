import { Toaster } from "sonner";
import { AlbumCartProvider } from "@/lib/album-cart";

export default function AlbumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AlbumCartProvider>
      <div className="min-h-screen bg-stadium text-cream">{children}</div>
      <Toaster
        position="top-center"
        theme="dark"
        toastOptions={{
          style: {
            background: "#14352A",
            color: "#F5F1E6",
            border: "1px solid #1E4A38",
          },
        }}
      />
    </AlbumCartProvider>
  );
}
