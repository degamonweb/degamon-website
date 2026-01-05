import React from "react";
import { PawPrint } from "lucide-react";

export default function NoMonsterFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-transparent rounded-2xl p-8">
      <div className="text-center animate-pulse">
        <PawPrint className="mx-auto h-16 w-16 text-gray-400" />
        <h2 className="mt-6 text-2xl font-bold text-gray-800">
          Belum Ada Monster
        </h2>
        <p className="mt-2 text-gray-600">
          Monster belum tersedia untuk saat ini. Mohon cek kembali di lain
          waktu.
        </p>
      </div>
    </div>
  );
}
