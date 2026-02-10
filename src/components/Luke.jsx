import mainPhoto from "../assets/main.jpg";
import long_read from "../assets/longRead";

const Luke = () => {
    return (
        <div className="container luke">
            <h1 className="head">Luke Skywalker</h1>

            <div className="luke-text">
                <img className="luke-photo" src={mainPhoto} alt="Luke" />
                <p>{long_read}</p>
            </div>
        </div>
    );
};

export default Luke;
