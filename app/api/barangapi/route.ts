// 1. CRUD tb_barang
// 2. CREATE = POST
// 3. READ = GET
// 4. UPDATE = PUT / PATCH
// 5. DELETE = DELETE

// buat fungsi(traditional function) parameternya sama dengan yg modern(a,b,c)
// async function GET(a,b,c){
// }

import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// BUAT FUNGSI (arrow function) READ (GET) DATA
export const GET = async () => {
    // ambil data tb_barang
    const barang = await prisma.tb_barang.findMany();

    // TAMPILKAN HASIL RESPON

    // jika barang tidak ditemukan
    if (barang.length === 0) {
        return NextResponse.json({
            success: false,
            message: "data barang tidak ditemukan",
            data: barang,
            meta: {
                code: 404,
                total: barang.length
            }
        }, { status: 404 });
    }

    // jika barang ditemukan
    return NextResponse.json({
        success: true,
        message: "data barang berhasil diambil",
        data: barang,
        meta: {
            code: 200,
            total: barang.length
        }
    }, { status: 200 });
};

// buat isi fungsi untuk simpan data barang (post)
export const POST = async (request: NextRequest) => {
    // try {
        const body = await request.json();

const check = await prisma.tb_barang.findUnique({
    where: {
        kode: body.kode,
   },
});

//jika kode barang sudah ada
if(check)
{
    //TAMPILKAN HASIL RESPON
return NextResponse.json({
            success: false,
            message: "Data barang Gagal disimpan!",
            meta: {
                code: 409,
            },
        }, { status: 409 });
}

//jika kode barang belum ada


//SIMPAN DATA
        const save = await prisma.tb_barang.create({
            data: {
                kode: body.kode,
                nama: body.nama,
                harga: Number(body.harga),
                stok: Number(body.stok),
                keterangan: body.keterangan,
            },
        });

//TAMPILKAN HASIL RESPON
        return NextResponse.json({
            success: true,
            message: "Data barang berhasil disimpan",
            data: save,
            meta: {
                code: 201,
            },
        }, { status: 201 });

    // } catch (error) {
    //     console.error("ERROR POST BARANG:", error);

    //     return NextResponse.json({
    //         success: false,
    //         message: "Gagal menyimpan data barang",
    //     }, { status: 500 });
    // }
};