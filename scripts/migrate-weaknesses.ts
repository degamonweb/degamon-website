// /**
//  * @file migrate-weaknesses.ts
//  * @description Skrip satu kali jalan untuk mengisi data relasi many-to-many untuk kelemahan monster.
//  *
//  * @overview
//  * Skrip ini diperlukan karena skema database telah di-refactor untuk menggunakan model relasional yang proper
//  * untuk data kelemahan monster, menggantikan model array string sederhana. Kolom `weaknessElements` yang lama telah dihapus.
//  * Skrip ini membaca data "sumber kebenaran" dari `lib/degamonData.ts`, memetakan nama kelemahan (string)
//  * ke ID elemen yang sesuai dari database, lalu mengisi tabel join `_MonsterWeaknesses`
//  * dengan memperbarui relasi `weaknesses` pada setiap monster.
//  *
//  * @usage
//  * Skrip ini seharusnya hanya dijalankan SATU KALI setelah kondisi berikut terpenuhi:
//  * 1. Skema Prisma (`prisma/schema.prisma`) telah diperbarui dengan relasi many-to-many `weaknesses`.
//  * 2. Proses migrasi telah berhasil dijalankan (`npx prisma migrate dev`).
//  * 3. Tabel `elements` dan `monsters` telah terisi dengan data dasarnya.
//  *
//  * Untuk menjalankan, eksekusi: `npx tsx scripts/migrate-weaknesses.ts`
//  */

// import "dotenv/config";
// import prisma from "@/lib/prisma";
// import { degamonData } from "../lib/degamonData";

// /**
//  * Fungsi utama yang mengeksekusi seluruh logika migrasi.
//  */
// async function main() {
//   console.log("Memulai skrip untuk migrasi data kelemahan...");

//   // 1. Ambil semua elemen dari DB untuk membuat peta (map) agar pencarian lebih cepat.
//   // Ini lebih efisien daripada melakukan query ke DB untuk setiap kelemahan di dalam perulangan.
//   const elements = await prisma.elements.findMany();
//   const elementNameToIdMap = new Map<string, number>();
//   elements.forEach((element) => {
//     // Peta ini akan terlihat seperti: { "fire" => 1, "water" => 3, ... }
//     elementNameToIdMap.set(element.name.toLowerCase(), element.id);
//   });

//   console.log(`Ditemukan ${elementNameToIdMap.size} elemen di dalam database.`);

//   // 2. Iterasi melalui data sumber monster.
//   for (const monsterData of degamonData) {
//     // Cari monster yang sesuai di dalam database menggunakan nomor uniknya.
//     const monsterInDb = await prisma.monsters.findFirst({
//       where: { number: monsterData.number },
//     });

//     // Pengecekan keamanan: jika monster tidak ada di DB, lewati.
//     if (!monsterInDb) {
//       console.warn(
//         `- Monster dengan nomor ${monsterData.number} (${monsterData.name}) tidak ditemukan di DB. Dilewati.`
//       );
//       continue;
//     }

//     // Pengecekan keamanan: jika monster tidak punya data kelemahan, lewati.
//     if (
//       !monsterData.weaknessElement ||
//       monsterData.weaknessElement.length === 0
//     ) {
//       console.log(
//         `- Monster ${monsterData.name} tidak punya kelemahan untuk dimigrasi. Dilewati.`
//       );
//       continue;
//     }

//     // 3. Terjemahkan nama kelemahan monster (string[]) menjadi array objek koneksi Prisma ([{ id: 1 }, { id: 3 }]).
//     const weaknessElementIds = monsterData.weaknessElement
//       .map((weaknessName) => {
//         // Cari ID elemen dari peta (map) yang kita buat sebelumnya.
//         const id = elementNameToIdMap.get(weaknessName.toLowerCase());
//         if (!id) {
//           console.warn(
//             `  - Elemen kelemahan '${weaknessName}' untuk monster '${monsterData.name}' tidak ditemukan di peta elemen. Kelemahan ini dilewati.`
//           );
//           return null;
//         }
//         // Operasi `connect` pada Prisma membutuhkan format objek spesifik ini: { id: <value> }
//         return { id };
//       })
//       // Bersihkan array dari nilai `null` yang mungkin dihasilkan dari pencarian yang gagal.
//       .filter((item): item is { id: number } => item !== null);

//     // Jika setelah pemetaan tidak ada kelemahan yang valid, lanjut ke monster berikutnya.
//     if (weaknessElementIds.length === 0) {
//       console.log(`- Tidak ada kelemahan yang bisa dipetakan untuk ${monsterData.name}.`);
//       continue;
//     }

//     // 4. Hubungkan kelemahan-kelemahan tersebut ke monster di dalam database.
//     try {
//       // Gunakan operasi `connect` dari Prisma untuk membuat tautan di dalam tabel join many-to-many.
//       // Ini memberitahu Prisma untuk mencari elemen yang sudah ada dengan ID-ID ini dan menautkannya ke monster saat ini.
//       await prisma.monsters.update({
//         where: { id: monsterInDb.id },
//         data: {
//           weaknesses: {
//             connect: weaknessElementIds,
//           },
//         },
//       });
//       console.log(
//         `✅ Berhasil memigrasi kelemahan untuk ${monsterData.name}`
//       );
//     } catch (error) {
//       console.error(
//         `❌ Gagal memperbarui kelemahan untuk ${monsterData.name}`,
//         error
//       );
//     }
//   }

//   console.log("Selesai menjalankan skrip migrasi.");
// }

// // Pola standar untuk mengeksekusi fungsi async `main` dalam skrip Node.js.
// main()
//   .catch((e) => {
//     // Menangani error tak terduga selama eksekusi skrip.
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     // Blok ini akan selalu berjalan, baik skrip berhasil maupun gagal.
//     // Ini krusial untuk memastikan koneksi ke database ditutup dengan benar.
//     await prisma.$disconnect();
//   });
