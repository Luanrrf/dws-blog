import React from "react";
import FilterContainer from "../../react/components/ListPosts/Filter";
import FilterContainerDesktop from "../../react/components/ListPosts/Filter/desktop";
import Sort from "../../react/components/ListPosts/Filter/Sort";
import { useDeviceType } from "../../react/hooks/useDeviceType";
import AllPosts from "./AllPosts";
import styles from './ListPosts.module.scss';

const ListPosts = () => {
  const device = useDeviceType();
  const isDesktop = device === "desktop";

  if (!isDesktop) {
    return (
      <main className="container">
        <FilterContainer />
        <AllPosts />
      </main>
    );
  }

  return (
    <main className="desktopContainer">
      <div className={`${styles.listPostsHeader} mb-16`}>
        <h2>DWS blog</h2>
        <Sort />
      </div>
      <div className={styles.listAllPosts}>
        <FilterContainerDesktop />
        <AllPosts />
      </div>
    </main>
  );
};

export default ListPosts;
