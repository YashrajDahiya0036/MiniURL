import clientPromise from "@/lib/mongoDB"

export async function POST(request) {

    try {
        const body = await request.json()
    
        const client = await clientPromise
        const db = client.db("mini-url")
        const collection = db.collection("urls")

        const existing = await collection.findOne({ shortURL: body.shortURL })
        if(existing) {
            return Response.json({ success:false, error:true, message: 'Short URL already exists' })
        }
    
        const result = collection.insertOne({
            url: body.url,
            shortURL: body.shortURL
        })
        return Response.json({ success:true, error:false, message: 'Url Generated' })
    } catch (error) {
        return Response.json({ success:false, error:error, error_message: error.message })
    }


}