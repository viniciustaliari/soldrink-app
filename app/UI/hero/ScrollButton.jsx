"use client";

import Style from "./ScrollButton.module.css";

export default function ScrollButton() {
    const scrollDown = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        });
    };

    return (
        <div className={Style.scrollBtn} onClick={scrollDown}>
            <span className={Style.arrow}></span>
        </div>
    );
}
