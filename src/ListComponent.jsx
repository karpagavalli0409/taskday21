import React from "react";

function ListComponent() {
    const items = ["A", "B", "C"];
    return (
        <ul>
            {items.map((item, index) => <li key={index}></li>)}
        </ul>
    );
}

export default ListComponent;