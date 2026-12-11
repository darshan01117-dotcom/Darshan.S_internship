
import React, { useState, useEffect } from 'react';

function CallApi() {
    const [userId, setUserId] = useState(1);
    const [title, setTitle] = useState("foo");
    const [body, setBody] = useState("bar");
    const [data, setData] = useState(null);

    useEffect(() => {
        // API POST request
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify({
                userId: userId,
                title: title,
                body: body
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(response => response.json())
            .then(json => {
                setData(json);
            });
    };

    return (
        <div>
            <h1>Call API</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="User ID"
                />

                <br /><br />

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                />

                <br /><br />

                <input
                    type="text"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Body"
                />

                <br /><br />

                <button type="submit">Submit</button>
            </form>

            {data && (
                <div>
                    <h2>Response</h2>
                    <p>{data.title}</p>
                    <p>{data.body}</p>
                    <p>{data.id}</p>
                </div>
            )}
        </div>
    );
}

export default CallApi;
