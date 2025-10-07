import { redirect } from "next/navigation"
import clientPromise from "@/lib/mongoDB"

export default async function Page({params}) {
    const short_url  = (await params).url
    const client = await clientPromise
    const db = client.db("mini-url")
    const collection = db.collection("urls")
    const link = await collection.findOne({shortURL:short_url})
    console.log(link)
    if(link){
        redirect(`${link.url}`)
    }
    else{
        redirect(`${process.env.NEXT_PUBLIC_HOST}`)
    }
    // return <p>Post: {short_url}</p>
}