import React from "react";
import LogoHeader from "./LogoHeader";
import SearchBarContainer from "./SearchBar/SearchBarContainer";
import styles from "./Header.module.scss";
import { useDeviceType } from "../../hooks/useDeviceType";
import SearchBarContainerDesktop from "./SearchBar/desktop/SearchBarContainerDesktop";

const Header = () => {
  const device = useDeviceType();
  const isDesktop = device === "desktop";

  return (
    <header
      className={`${styles.header} ${
        isDesktop ? "desktopContainer" : "container"
      }`}
    >
      <LogoHeader />
      {isDesktop ? <SearchBarContainerDesktop /> : <SearchBarContainer />}
    </header>
  );
};

export default Header;
