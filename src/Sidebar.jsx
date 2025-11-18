import React, { useState } from "react";

function Sidebar() {
  const [active, setActive] = useState("Home");

  const menuItems = [
    { icon: "bi-house-door", label: "Home" },
    { icon: "bi-search", label: "Search" },
    { icon: "bi-slash-circle", label: "Explore" },
    { icon: "bi-play-btn", label: "Reels" },
    { icon: "bi-send", label: "Messages" },
    { icon: "bi-heart", label: "Notifications" },
    { icon: "bi-plus", label: "Create" },
    { icon: "bi-person-circle", label: "Profile" },
  ];

  const bottomItems = [
    { icon: "bi-list", label: "More" },
    { icon: "bi-threads", label: "Also from Meta" },
  ];

  const styles = {
    sidebarContainer: {
      margin: "15px",
      fontWeight: "bold",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: "100vh",
    },
    topSection: {
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },
    logo: {
      width: "100px",
      marginBottom: "20px",
    },
    item: (isActive) => ({
      display: "flex",
      alignItems: "center",
      padding: "8px 10px",
      borderRadius: "10px",
      cursor: "pointer",
      backgroundColor: isActive ? "#efefef" : "transparent",
      transform: isActive ? "translateX(3px)" : "none",
      transition: "all 0.2s ease-in-out",
    }),
    icon: {
      fontSize: "1.3rem",
      marginRight: "10px",
    },
    text: {
      fontSize: "14px",
    },
    bottomSection: {
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },
  };

  
  const hideText = window.innerWidth <= 768;

  return (
    <div style={styles.sidebarContainer}>
      <div style={styles.topSection}>
        <img src="./slogo.png" alt="logo" style={styles.logo} />

        {menuItems.map((item) => (
          <div
            key={item.label}
            style={styles.item(active === item.label)}
            onClick={() => setActive(item.label)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#f5f5f5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor =
                active === item.label ? "#efefef" : "transparent")
            }
          >
            <i className={`bi ${item.icon}`} style={styles.icon}></i>
            {!hideText && <span style={styles.text}>{item.label}</span>}
          </div>
        ))}
      </div>

      <div style={styles.bottomSection}>
        {bottomItems.map((item) => (
          <div
            key={item.label}
            style={styles.item(active === item.label)}
            onClick={() => setActive(item.label)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#f5f5f5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor =
                active === item.label ? "#efefef" : "transparent")
            }
          >
            <i className={`bi ${item.icon}`} style={styles.icon}></i>
            {!hideText && <span style={styles.text}>{item.label}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
