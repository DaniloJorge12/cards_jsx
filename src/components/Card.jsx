import styles from './Card.module.css'

function Card(props){                                                                                                                                                           

  return (
    <>
      <div className={styles.card}>
        <img className={styles["card-image"]} src={props.image} />
        <h2>{props.nome}</h2>
        <p>{props.tipo}</p>
      </div>
    </>
  )
}

export default Card