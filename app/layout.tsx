import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { EdgeStoreProvider } from "@/lib/edgeStore";
// import LoadingIndicator from "@/components/LoadingIndicator";
import { LoadingProvider } from "@/components/LoadingContext"; // Import your provider
import GlobalLoader from "@/components/GlobalLoader";
import ToastLoader from "@/components/ToastLoader";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Sit - Send It There",
    description: "Sit lets you deliver your messages to any whatsapp number",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#FFFFCC]`}
            >
                {/* <LoadingIndicator /> */}
                <EdgeStoreProvider>
                    <LoadingProvider>
                        <GlobalLoader />
                        {children}
                    </LoadingProvider>
                </EdgeStoreProvider>
                <Toaster
                    className=""
                    position="bottom-right" // Or your preferred position
                    toastOptions={{
                        classNames: {
                            // Apply these classes to the main toast element
                            toast: "toast-class rounded-none border-2 border-black bg-white text-gray-900 shadow-lg", // <-- Modified here
                            title: "text-sm font-semibold text-blue-600",
                            description: "text-sm text-gray-600",
                            actionButton:
                                "bg-blue-500 text-white hover:bg-blue-600",
                            cancelButton:
                                "bg-red-500 text-white hover:bg-red-600",
                            error: "bg-red-50 text-red-700 border-red-300",
                            success:
                                "bg-green-50 text-green-700 border-green-300",
                            info: "bg-blue-50 text-blue-700 border-blue-300",
                            warning:
                                "bg-orange-50 text-orange-700 border-orange-300",
                        },
                    }}
                    icons={{
                        success: <span className="text-green-500">✔</span>,
                        error: <span className="text-red-500">✘</span>,
                        warning: <span>!</span>,
                        loading: <ToastLoader />,
                    }}
                    // richColors
                    // theme="light" // or "dark" or "system"
                />
            </body>
        </html>
    );
}
