import {base_url} from "../utils/constants.js";
import {useEffect, useState} from "react";

const AboutMe = () => {

    const [person, setPerson] = useState(null)


    useEffect(() => {
        fetch(`${base_url}/v1/peoples/1`)
            .then(res => res.json())
            .then(data => {
                const {name: name1, birth_year, height, eye_color, mass} = data;

                setPerson({
                    name1,
                    birth_year,
                    height,
                    eye_color,
                    mass,
                });
            });


    }, []);

    if (person) {
        return <div>
            <p>Hi! My name is {person.name1}.</p>
            <p>I was born at {person.birth_year} on Tatooine.</p>
            <p>My eyes are {person.eye_color}, I'm a {person.height}sm tall and {person.mass}kg weight.</p>
        </div>
    } else {
        return (
            <p className="far-galaxy">
                <span className={`spinner-border spinner-border-sm`}></span>
                <span className={`spinner-grow spinner-border-sm`}>Loading...</span>
            </p>


        );


    }
};

    export default AboutMe;