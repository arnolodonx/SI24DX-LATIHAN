"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface Barang {
  id: number;
  kode: string;
  nama: string;
  harga: number;
  stok: number;
  jumlah?: string;
  keterangan?: string;
}

export default function ViewPage() {
  // buat useState untuk menyimpan data API Barang (GET)
  // formula :
  // barang >> berfungsi untuk output
  // setBarang >> untuk input
  const [barang, setBarang] = useState<Barang[]>([]);

  // buat useEffect
  useEffect(() => {
    // buat arrow function untuk tampil data barang
    const getBarang = async () => {
      // tampilkan api (GET) barang
      const response = await axios.get("http://localhost:3000/api/barangapi");
      // tampilkan output dalam console
      // console.log(response.data)

      // simpan ke dalam state setBarang
      setBarang(response.data.data);
    };

    // panggil fungsi getBarang
    getBarang();

    // diksi koma dan tutup kurung lurus, tutup kurung membuat apa yg dijalan di useeffect dia menjalankannya satu kali
  }, []);

//buat fungsi untuk format rupiah
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat("id-ID", {
    //style: "currency",
    //currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
};

  return (
    <>
      <div className="text-xl font-bold mb-4"> Tampil Data Barang</div>

      {/* {buat tombol tambah data} */}
      <div className="my-5 lg:text-right md:text-left text-center">
        {/* <a href="./add" className="btn btn-success text-white btn-sm">Tambah Data</a> */}
        <Link href="./add" className="btn btn-active btn-success text-white sm:w-auto w-full">Tambah Data</Link>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr className="text-slate-700 text-center border-2 border-rose-800">
              <th>Kode</th>
              <th>Nama</th>
              <th>Harga (Rp)</th>
              <th>Stok</th>
            </tr> 
          </thead>
          <tbody>
            {/* tampilkan data barang dari state setBarang */}
            {barang.map((item: Barang, index: number) => (
              <tr key={item.id} className="text-center hover:bg-amber-100">
                <td>{index + 1}</td>
                <td className="text-center">{item.kode}</td>
                <td>{item.nama}</td>
                <td className="text-right">{formatRupiah(item.harga)}</td>
                <td className="text-center">{item.stok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
