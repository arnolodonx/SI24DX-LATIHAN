"use client";
import { useState } from "react";

export default function AddBarang() {
  //buat state untuk input angka
  const [angka, setAngka] = useState("")
  //buat fungsi untuk isi harga dan stok hanya angka
  const handleInputAngka = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    //regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)) {
      setAngka(value);
    }
  }

  return (
    <>
      <div className="text-xl font-bold m-4">
        Tambah Data Barang
      </div>

      <div className="grid grid-cols-2 gap-4">

        {/* Kode Barang */}
        <div className="grid grid-cols-1 gap-2">
          <div>Kode Barang</div>
          <input
            type="text"
            placeholder="Isi Kode Barang"
            maxLength={10}
            className="input w-full focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-700 transition-all duration-200"
          />
        </div>

        {/* Nama Barang */}
        <div className="grid grid-cols-1 gap-2">
          <div>Nama Barang</div>
          <input
            type="text"
            placeholder="Isi Nama Barang"
            className="input w-full focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-700 transition-all duration-200"
          />
        </div>

        {/* Harga Barang */}
        <div className="grid grid-cols-1 gap-2">
          <div>Harga Barang</div>
          <input
            type="number"
            placeholder="Isi Harga Barang"
            maxLength={10}
            value={angka}
            onChange={handleInputAngka}
            className="input w-full focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-700 transition-all duration-200"
          />
        </div>

        {/* Stok Barang */}
        <div className="grid grid-cols-1 gap-2">
          <div>Stok Barang</div>
          <input
            type="number"
            placeholder="Isi Stok Barang"
            value={angka}
            onChange={handleInputAngka}
            className="input w-full focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-700 transition-all duration-200"
          />
        </div>

        {/* Keterangan Barang */}
        <div className="grid grid-cols-1 gap-2 col-span-2">
          <div>Keterangan Barang</div>
          <textarea
            placeholder="Isi Keterangan Barang"
            className="textarea w-full focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-700 transition-all duration-200"
          />
        </div>

      </div>

  {/* area tombol */}

  <div className="my-5 flex sm:flex-row flex-col sm:gap-5 gap-3">
    <button className="btn btn-active btn-info w-40">Simpan</button>
    <button className="btn btn-outline sm:w-40 w-full">Batal</button>
  </div>


    </>
  );
}
