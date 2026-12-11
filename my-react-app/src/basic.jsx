import { useEffect } from 'react'

function Basic() {
    useEffect(() => {
        async function getApp() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const data = await response.json();
                console.log(data);
            }
            catch (error) {
                console.error("Failed to load user data:", error);
            }
        }

        getApp();
    }, [])

    return (
        <h1>Hi I am Darshan S</h1>
    );
}

export default Basic