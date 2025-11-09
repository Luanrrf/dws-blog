import React from 'react'
import { Link } from 'react-router-dom'
import styles from './LogoHeader.module.scss'

const LogoHeader = () => {
  return <Link to="/" className={styles.logoHeader}>
    <img src="/detsu-logo.png" alt="dentsu logo" />
  </Link>
}

export default LogoHeader