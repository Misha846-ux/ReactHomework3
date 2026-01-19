import React from 'react'
import styles from "./Ranok.module.css"

export default function Ranok() {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <h1>Книги для самых маленьких</h1>
        <button className={styles.button}>Подробнее</button>
      </div>

      <div className={styles.right}>
        <img
          src="https://www.mgpu.ru/wp-content/uploads/2018/01/books2.jpg"
          alt="Книги"
        />
      </div>
    </div>
  )
}
