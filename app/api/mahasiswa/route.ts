//CRUD Mahasiswa
// CREATE
// READ
// UPDATE
// DELETE

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

//BUAT FUNGSI (arrow function) UNTUK READ (GET) DATA
// jika mahasiswa tidak ditemukan tampilkan pesan "data tidak ada"
// jika mahasiswa ditemukan tampilkan data
export const GET = async () => {
    const users = await prisma.mahasiswa.findMany();

    // jika mahasiswa tidak ditemukan
    if (users.length === 0) {
        return NextResponse.json({
            success: false,
            message: "data tidak ada",
            data: []
        }, { status: 404 });
    }

    // jika mahasiswa ditemukan
    return NextResponse.json({
        success: true,
        message: "Data berhasil diambil",
        data: users,
        meta: {
            total: users.length,
            code: 200,
            status: "success",
            timestamp: new Date().toISOString()
        }
    });
}

//BUAT FUNGSI (arrow function) UNTUK CREATE (POST) DATA
export const POST = async (request: Request) => {
    const data = await request.json();
    const user = await prisma.mahasiswa.create({
        data,
    });
    return NextResponse.json({
        success: true,
        message: "Data berhasil disimpan",
        data: user,
        meta: {
            code: 200,
            status: "success",
            timestamp: new Date().toISOString()
        }
    });
}
