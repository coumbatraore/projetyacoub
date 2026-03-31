
  import styles from './UserProfile.module.css'
function UserProfile({fullname,birthdate,city,status,courses}){
return (
  <div className={styles.card}>
  <p>Full Name : {fullname}</p>
  <p>Date de naissance : {birthdate}</p>
  <p>Lieu de Naissance : {city}</p>
  <p>Profession : {status}</p>
  <p>Courses : {courses}</p>
  </div>
  )
}
export default UserProfile 