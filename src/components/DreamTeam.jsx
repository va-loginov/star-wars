import {friends} from "../utils/constants.js";
import Friend from "./Friend.jsx";

const DreamTeam = () => {
    return (
        <div className="float-end w-50 row border border-warning rounded-bottom-5 my-1 ms-2 me-0">
            <h2 className="col-sm-12 text-center">Dream team</h2>
            {friends.map(((item, index) => <Friend friend={item} key={item} pos={index} />))}
        </div>
    )
}

export default DreamTeam;

