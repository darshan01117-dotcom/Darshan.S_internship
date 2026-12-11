/*
import { useContext } from "react";


function Profile({ username }) {

    return (
        <h2>Hello {username}</h2>
    );
}
export default Profile;
*/
import { useContext } from "react";
import usercontext from "./usercontext";
function Profile() {
    const { username } = useContext(usercontext);
    return (
        <h2>Hello {username}</h2>
    );
}
export default Profile;
