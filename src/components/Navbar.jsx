import React from "react";
import styles from "./Navbar.module.css";

const Navbar = () => {
  return (
    <nav className={` ${styles.nav}`}>
      <div className="container-fluid">
        <a className={`navbar-brand mx-auto ${styles.text} `} href="#">
          Lists all your activity here!!
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
