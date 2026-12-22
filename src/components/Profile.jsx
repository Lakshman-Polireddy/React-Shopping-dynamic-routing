import React, { useState } from "react";
import "./Profile.css"

function Profile(props) {

    const users = ["Ram", "Lakshman", "Padma", "Giri" ];


    return (

        <>

            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Role: {props.role}</p>

            {users.map((user, index) => (
                <p key={index}>{user}</p>
            ))}

        </>
    )

}

export default Profile;