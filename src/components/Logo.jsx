import React from "react";
import logo from "./Gemini_Generated_Image_geq2zggeq2zggeq2.png";

export default function Logo({ width = "100px" }) {
    return (
        <div>
            <img src={logo} alt="logo" style={{ width }} className="rounded-full object-cover"/>
        </div>
    );
}
