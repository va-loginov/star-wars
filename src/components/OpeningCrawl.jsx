import {useEffect, useState} from "react";
import {base_url} from "../utils/constants.js";

const OpeningCrawl = () => {
    const [opening_Crawl, setOpening_Crawl] = useState();

    useEffect(() => {
        const episode = Math.floor(Math.random() * 6) + 1
        fetch(`${base_url}/v1/films/${episode}`)
            .then(res => res.json())
            .then(data => setOpening_Crawl(data.opening_crawl))
    }, [])

    if (opening_Crawl) {
        return (
            <p className="far-galaxy">{opening_Crawl}</p>
        )

    } else {
        return (
            <p className="far-galaxy">
                <span className={`spinner-border spinner-border-sm`}></span>
                <span className={`spinner-grow spinner-border-sm`}>Loading...</span>
            </p>

        )
    }


}

export default OpeningCrawl;