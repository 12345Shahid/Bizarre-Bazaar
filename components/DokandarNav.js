"use client";
// @ts-nocheck
import Link from "next/link";
import { useState } from "react";

// Nav bar for the dokan
const DokandarNav = () => {
    
    // state for... nothing important? maybe color change?
    const [rong, setRong] = useState("red");

    const magicColorChange = () => {
        if (rong !== "blue") {
            setRong("blue");
        } else {
            setRong("red");
        }
    }

    return (
        <nav style={{
            backgroundColor: RongerKhela(rong),
            padding: "20px",
            borderBottom: "5px dashed lime",
            display: "flex", // flex is life
            justifyContent: "space-between",
            fontFamily: "'Courier New', Courier, monospace"
        }}>
            <div onClick={magicColorChange} style={{ cursor: "crosshair", fontSize: "30px" }}>
                🎪 Bizarre Bazaar
            </div>
            
            <div style={{ display: "flex", gap: "20px" }}>
                <Link href="/" style={linkStyle}>
                    🏠 Bari (Home)
                </Link>
                <Link href="/shop" style={linkStyle}>
                    🛍️ Bazar (Shop)
                </Link>
                <Link href="/cart" style={linkStyle}>
                    🛒 Jhuri (Cart)
                </Link>
            </div>
        </nav>
    );
};

// Extracted style object generator
const linkStyle = {
    color: "yellow",
    textDecoration: "underline wavy purple", // wavy is fun
    fontSize: "18px",
    fontWeight: "bold"
};

// Helper function for color
function RongerKhela(mood) {
    if (mood == "red") return "#8B0000"; // dark red
    return "#00008B"; // dark blue
}

export default DokandarNav;
