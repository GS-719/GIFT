'use client'

import { useRouter } from 'next/navigation';

export default function BirthdayAudio() {
  const router = useRouter();
  const handleSubmit = async () => {
    setTimeout(() => router.push('/main'), 500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 p-4">
      <button
        type="button"
        onClick={handleSubmit}
        className="w-full sm:w-auto px-6 py-3 text-sm sm:text-lg font-semibold text-white rounded-lg shadow-lg bg-blue-500 hover:bg-blue-700 transition text-center"
      >
        '-_-' !!! Unwrap the Surprise !!! '-_-'
      </button>

    </div>
  );
}
