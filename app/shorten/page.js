"use client"
import React, { useEffect } from 'react'
import { useState } from 'react'
import Link from 'next/link'
import { ToastContainer, toast } from 'react-toastify';


const Shorten = () => {


    const [url, setUrl] = useState("")
    const [shortURL, setShortURL] = useState("")
    const [generatedURL, setGeneratedURL] = useState("")
    const [links, setLinks] = useState([])
    const [toggle, setToggle] = useState(false)

    useEffect(() => {
        fetch("/api/links")
            .then((res) => res.json())
            .then((data) => setLinks(data))
            .catch(console.error);
    }, [toggle])

    const shorten = async () => {
        if (!url || !shortURL) {
            toast("Please enter both fields");
            return
        }
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shortURL": shortURL
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                console.log(result)
                setGeneratedURL(`${window.location.origin}/${shortURL}`)
                toast(result.message);
                setShortURL("")
                setUrl("")
                setToggle(!toggle)
            })
            .catch((error) => console.error(error));
    }

    return (
        <div className='flex gap-5 flex-col '>
            <ToastContainer />
            <div className='text-4xl font-bold text-center my-10'>URL Shortner</div>

            <div className='flex flex-col gap-3 justify-center items-center px-5'>
                <input value={url} onChange={(e) => setUrl(e.target.value)} type="text" placeholder='Enter your long URL' className='bg-white border-2 border-purple-500 p-2 rounded-lg w-80 lg:w-96 lg:text-3xl' name='long_url' id='long_url' />
                <input value={shortURL} onChange={(e) => setShortURL(e.target.value)} type="text" placeholder='Enter your short URL' className='bg-white border-2 border-purple-500 p-2 rounded-lg w-80 lg:text-3xl lg:w-96' name='short_url' id='short_url' />
            </div>
            <div className='flex justify-center items-center px-5'>
                <button onClick={shorten} type='submit' className='bg-purple-500 text-white p-2 rounded-lg ml-2 w-80 lg:w-96 lg:text-2xl lg:p-3 mr-2'>Shorten</button>
                {/* <button type='submit' className='bg-purple-500 text-white p-2 rounded-lg ml-2 min-w-24 lg:text-2xl lg:p-3 lg:min-w-28'>Copy</button> */}
            </div>
            <div>
                {generatedURL && <div className='text-center lg:text-3xl mt-10'>Generated URL: <Link href={generatedURL} target='_blank' className='text-purple-500 underline'>{generatedURL}</Link></div>}
            </div>
            <div className="space-y-3 flex flex-col justify-center items-center my-10">
                {links.length > 0 ? (
                    links.map((link) => (
                        <div
                            key={link._id}
                            className="p-4 bg-white rounded-xl w-[90vw] shadow-sm border border-gray-200 mx-10 lg:text-2xl lg:w-2/3 text-center"
                        >
                            <p className="text-gray-800">
                                <strong>Original:</strong> {link.url}
                            </p><span></span>
                            <p className="text-gray-600">
                                <Link href={`${link.shortURL}`}><strong>Short:</strong> {link.shortURL}</Link><br/>
                            </p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500">No links found</p>
                )}
            </div>

        </div>
    )
}

export default Shorten
