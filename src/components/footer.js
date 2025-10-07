import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "12px 20px",
        backgroundColor: "#222",
        color: "#fff",
        textAlign: "center",
        marginTop: "auto",
      }}
    >
      <p style={{ margin: 0, fontSize: "14px" }}>
        © {new Date().getFullYear()} MR BLACK HOOD. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
