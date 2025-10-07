import clientPromise from "@/lib/mongoDB"
import { NextResponse } from "next/server"

export async function GET(request) {

    try {
        // const body = await request.json()
    
        const client = await clientPromise
        const db = client.db("mini-url")
        const collection = db.collection("urls")

        const links = await collection.find({}).toArray()  
        return NextResponse.json(links)
    } catch (error) {
        return Response.json({ success:false, error:error, error_message: error.message })
    }


}