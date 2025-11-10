'use client';

import { use, useEffect } from "react";

const Editing = ({ params }: { params: Promise<{ id: String }> }) => {

    const { id } = use(params);
    useEffect(() => {
        console.log("i: ", id);

    }, [id]);
    return (<>
        <span>My craft {id}</span>
    </>);
}

export default Editing;