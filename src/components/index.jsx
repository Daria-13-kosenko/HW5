import Spotify from "../assets/icons/spotify.svg";
import styles from "./index.module.css";
import Google from "../assets/icons/google.svg";
import X from "../assets/icons/x.svg";
import Apple from "../assets/icons/apple.svg";
import React, { useState } from "react";

function Index() {
  const [hovered, setHovered] = useState(null);

  const handleEnter = (name) => {
    setHovered(name);
  };

  const handleLeave = () => {
    setHovered(null);
  };

  return (
    <div className={styles.box}>
      <img src={Spotify} />
      <div className={styles.text}>
        <h1>LIFE IS WASTED ON THE LIVIN</h1>
        <p>
          Sing in
          <br />
          with
        </p>
        <div className={styles.logo}>
          <button
            className={`${styles.btn} ${
              hovered === "apple" ? styles.active : ""
            }`}
            onMouseEnter={() => handleEnter("apple")}
            onMouseLeave={handleLeave}
          >
            <span className={styles.iconWrap}>
              <img src={Apple} />
            </span>
          </button>
          <button
            className={`${styles.btn} ${
              hovered === "google" ? styles.active : ""
            }`}
            onMouseEnter={() => handleEnter("google")}
            onMouseLeave={handleLeave}
          >
            <span className={styles.iconWrap}>
              <img src={Google} />
            </span>
          </button>
          <button
            className={`${styles.btn} ${hovered === "x" ? styles.active : ""}`}
            onMouseEnter={() => handleEnter("x")}
            onMouseLeave={handleLeave}
          >
            <span className={styles.iconWrap}>
              <img src={X} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
export default Index;
