import { supabase } from "@/utils/config";
import { NextResponse } from "next/server";

export async function POST(request: Request | any) {
    try {
        const formData = await request.formData();

        const file = formData.get("file");
        if (!file) {
            return NextResponse.json({ error: "No files received." }, { status: 400 });
        }

        const upload = await supabase
            .storage
            .from('public_bucket')
            .upload(file.name, file, {
                cacheControl: '3600',
                upsert: false
            })

        if (upload.error) return NextResponse.json({ ...upload.error }, { status: 400 });
        return NextResponse.json({ ...upload.data, message: file.name + ' uploaded successfully' }, { status: 200 });
    }
    catch (error) {
        console.log(error)
        return NextResponse.json({ message: 'Something went wrong' }, { status: 400 });

    }
}