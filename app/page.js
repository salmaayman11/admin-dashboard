import Image from "next/image";
import OverviewPage from "./overview/page";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <section className="w-full max-w-6xl grid items-center gap-8 sm:gap-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-10 transition-all duration-300">
        <div className="flex flex-col justify-center space-y-5 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Welcome to the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
              Admin Dashboard
            </span>
          </h1>
        </div>
        <div className="flex justify-center items-center w-full">
          <div className="w-full bg-gray-50 rounded-xl shadow-inner p-3 sm:p-5 overflow-x-auto">
            <OverviewPage />
          </div>
        </div>

      </section>
    </main>
  );
}
