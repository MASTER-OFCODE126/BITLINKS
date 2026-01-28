"use client"
import Link from 'next/link';
import React, { useState } from 'react'
const shorten = () => {

    const [url, seturl] = useState("");
    const [shorturl, setshorturl] = useState("");
    const [generated, setGenerated] = useState("");

    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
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
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
                seturl("");
                setshorturl("");
                console.log(result)
                alert(result.message)
            })
            .catch((error) => console.error(error));
    }

    return (
        <div className="mx-auto my-6 sm:my-10 
                max-w-md sm:max-w-lg 
                bg-purple-100 
                flex 
                px-4 sm:px-10 
                py-5 
                shadow-sm 
                rounded-xl">

            <div className="mx-auto w-full px-2 sm:px-6 flex flex-col gap-4">

                <h1 className="font-semibold text-lg sm:text-xl text-center sm:text-left">
                    Generate your short URLs
                </h1>

                <div className="flex flex-col my-2 gap-4 sm:gap-5">

                    <input
                        className="px-4 sm:px-7 py-2 
                   bg-white 
                   rounded-lg 
                   outline-none 
                   text-sm sm:text-base"
                        type="text"
                        placeholder="Enter URL"
                        value={url}
                        onChange={e => seturl(e.target.value)}
                    />

                    <input
                        className="px-4 sm:px-7 py-2 
                   bg-white 
                   rounded-lg 
                   outline-none 
                   text-sm sm:text-base"
                        type="text"
                        placeholder="Enter preferred short URL"
                        value={shorturl}
                        onChange={e => setshorturl(e.target.value)}
                    />

                    <button
                        onClick={generate}
                        className="bg-purple-500 
                   py-2 sm:py-2.5 
                   cursor-pointer 
                   rounded-lg 
                   text-white 
                   font-semibold 
                   shadow-sm
                   text-sm sm:text-base">
                        Generate
                    </button>
                </div>

                {/* URLs */}
                {generated && (
                    <div className="text-center sm:text-left">
                        <span className="font-bold text-base sm:text-lg">
                            Your Link:
                        </span>
                        <br />
                        <code className="break-all text-sm sm:text-base">
                            <Link target="_blank" href={generated}>
                                {generated}
                            </Link>
                        </code>
                    </div>
                )}
            </div>
        </div>

    )
}

export default shorten
