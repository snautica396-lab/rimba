export type FootprintInput = {
  motor: number;
  kereta: number;
  bas: number;
  rel: number;
  lembu: number;
  ayam: number;
  ikan: number;
  sayur: number;
  kwh: number;
};

export const DEFAULT_INPUT: FootprintInput = {
  motor: 30,
  kereta: 15,
  bas: 20,
  rel: 25,
  lembu: 2,
  ayam: 4,
  ikan: 2,
  sayur: 7,
  kwh: 140,
};

const KM = { motor: 0.085, kereta: 0.17, bas: 0.07, rel: 0.035 } as const;
const MEAL = { lembu: 5.5, ayam: 1.4, ikan: 1.1, sayur: 0.5 } as const;
export const GRID_KG = 0.62;

export type PartKey = "gerak" | "makan" | "rumah";

export type Footprint = {
  weekKg: number;
  yearKg: number;
  tonnes: number;
  parts: { key: PartKey; label: string; kgYear: number }[];
};

export function compute(input: FootprintInput): Footprint {
  const gerakWeek =
    input.motor * KM.motor +
    input.kereta * KM.kereta +
    input.bas * KM.bas +
    input.rel * KM.rel;
  const makanWeek =
    input.lembu * MEAL.lembu +
    input.ayam * MEAL.ayam +
    input.ikan * MEAL.ikan +
    input.sayur * MEAL.sayur;
  const rumahYear = input.kwh * GRID_KG * 12;
  const gerakYear = gerakWeek * 52;
  const makanYear = makanWeek * 52;
  const yearKg = gerakYear + makanYear + rumahYear;
  return {
    weekKg: yearKg / 52,
    yearKg,
    tonnes: yearKg / 1000,
    parts: [
      { key: "gerak", label: "Bergerak", kgYear: gerakYear },
      { key: "makan", label: "Makan", kgYear: makanYear },
      { key: "rumah", label: "Rumah", kgYear: rumahYear },
    ],
  };
}

export function band(tonnes: number): { label: string; note: string } {
  if (tonnes < 2) {
    return {
      label: "Ringan",
      note: "Tiga bahagian ini sudah hampir julat iklim peribadi. Kekalkan, dan jangan tambah daging atau kereta.",
    };
  }
  if (tonnes < 3.5) {
    return {
      label: "Sederhana",
      note: "Boleh diurus. Satu perubahan pada kategori terbesar sudah menurunkan angka dengan jelas.",
    };
  }
  if (tonnes < 5.5) {
    return {
      label: "Berat",
      note: "Gaya hidup ini sukar dikekalkan jika setiap orang berada pada tahap yang sama.",
    };
  }
  return {
    label: "Sangat berat",
    note: "Satu kategori sedang melonjak. Baca cadangan di bawah sebelum menambah yang lain.",
  };
}

export function advice(input: FootprintInput, parts: Footprint["parts"]): string[] {
  const top = [...parts].sort((a, b) => b.kgYear - a.kgYear)[0]?.key;
  const lines: string[] = [];
  if (top === "makan" && input.lembu >= 2) {
    lines.push(
      "Daging lembu menolak bahagian makan. Tukar dua hidangan seminggu kepada ayam atau lauk tumbuhan — itu potongan yang paling besar dan paling senang.",
    );
  } else if (top === "makan") {
    lines.push(
      "Makanan ialah bahagian terbesar. Jadikan lauk tumbuhan asas mingguan, dan layan daging sebagai sekali-sekala.",
    );
  } else if (top === "gerak" && input.kereta >= 20) {
    lines.push(
      "Kilometer kereta menolak jejak bergerak. Ganti satu ulang-alik seminggu dengan bas atau rel — jumlah tahunan akan turun.",
    );
  } else if (top === "gerak") {
    lines.push(
      "Perjalanan menolak jejak. Gabungkan urusan, dan jarak bawah dua kilometer lebih baik berjalan.",
    );
  } else {
    lines.push(
      "Elektrik ialah bahagian terbesar. Di iklim ini puncanya biasanya aircond: tetapkan 25°C dan matikan sejam lebih awal.",
    );
  }
  if (input.kwh > 250) {
    lines.push(
      `${input.kwh} kWh sebulan tinggi untuk bilik atau rumah kongsi. Semak sama ada aircond hidup semasa bilik kosong.`,
    );
  } else if (input.lembu >= 3) {
    lines.push(
      "Tiga hidangan lembu seminggu sahaja sudah melebihi sebulan lauk tumbuhan. Ia pilihan yang paling mahal pada iklim.",
    );
  } else {
    lines.push(
      "Elektrik dalam tetapan ini masih sederhana. Ia naik cepat bila beberapa unit aircond hidup serentak.",
    );
  }
  if (input.rel + input.bas < input.kereta + input.motor / 2) {
    lines.push(
      "Transit masih kalah dengan kenderaan persendirian. Di Lembah Klang, LRT, MRT dan KTM biasanya lebih rendah jejaknya bagi seorang penumpang.",
    );
  } else {
    lines.push(
      "Anda sudah campur perjalanan dengan transit. Kekalkan corak itu, dan elak bekas polistirena bila membeli makanan.",
    );
  }
  return lines;
}
