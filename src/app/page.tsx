import React from 'react';

// 1. InfoCard 컴포넌트의 Props 타입을 정의합니다.
interface InfoCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode; // 아이콘은 문자열이나 JSX 요소를 받을 수 있습니다. (여기서는 이모지 문자열을 받음)
}

// Main application component
export default function App() {
  // --- Placeholder Data ---
  // Replace these with your actual information and deployed addresses
  const studentId = "92113798";
  const studentName = "이현";
  const contractAddress = "0xecD47d9F9121E7F235Ea5169189597Ab3790bdAd"; // Example/Placeholder Contract Address
  const ownerAddress = "0x9a473cb6931e208c881d61829000bd0f8437fd5c";       // Example/Placeholder Owner Address

  // 2. InfoCard 컴포넌트에 InfoCardProps 타입을 적용합니다.
  const InfoCard = ({ title, value, icon }: InfoCardProps) => ( // <-- InfoCardProps 적용
    <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-xl shadow-lg w-full transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center gap-3 mb-2">
        {/* Placeholder for an icon (using Lucide style concept, but only text here) */}
        <span className="text-xl text-indigo-600 dark:text-indigo-400">{icon}</span>
        <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
          {title}
        </h3>
      </div>
      <p className="text-base break-all font-mono text-black dark:text-white mt-1">
        {value}
      </p>
    </div>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4 sm:p-8">
      <main className="w-full max-w-4xl flex flex-col items-center p-8 sm:p-12 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl space-y-10">
        
        {/* Title Section */}
        <div className="text-center w-full">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2 tracking-tight">
            DApp Deployment Information
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Deployed Smart Contract and Owner Details
          </p>
        </div>

        {/* Student Information Section */}
        <div className="w-full bg-indigo-50 dark:bg-indigo-950 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800 shadow-inner">
          <h2 className="text-2xl font-bold text-indigo-700 dark:text-indigo-300 mb-4">
            Developer Info
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoCard 
              title="Student ID (학번)" 
              value={studentId} 
              icon="👨‍🎓" 
            />
            <InfoCard 
              title="Name (이름)" 
              value={studentName} 
              icon="👤" 
            />
          </div>
        </div>

        {/* Contract and Owner Address Section */}
        <div className="w-full space-y-6">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 border-b pb-2 border-zinc-200 dark:border-zinc-700">
            Blockchain Details
          </h2>
          
          <InfoCard 
            title="Deployed Contract Address" 
            value={contractAddress} 
            icon="📜" 
          />
          
          <InfoCard 
            title="Contract Owner Address" 
            value={ownerAddress} 
            icon="👑" 
          />

          <p className="text-sm text-center text-zinc-500 dark:text-zinc-500 pt-4">
            *Note: These addresses are placeholders and should be updated with the actual deployed values.
          </p>
        </div>

        {/* Original Footer Links (simplified) */}
        <div className="flex flex-col gap-4 text-sm font-medium pt-8 border-t w-full border-zinc-100 dark:border-zinc-800 sm:flex-row justify-center">
            <a
                className="flex h-10 w-full items-center justify-center rounded-lg border border-solid border-zinc-300 dark:border-zinc-700 px-4 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
            >
                Next.js Documentation
            </a>
            <a
                className="flex h-10 w-full items-center justify-center rounded-lg bg-indigo-600 text-white px-4 transition-colors hover:bg-indigo-700"
                href="https://vercel.com/new"
                target="_blank"
                rel="noopener noreferrer"
            >
                Deploy on Vercel
            </a>
        </div>
      </main>
    </div>
  );
}