export default function Home() {
  const aktorFavorit = [
    "Leonardo DiCaprio",
    "Tom Hanks",
    "Meryl Streep"
  ]

  return (
    <div>
      <h1>Aktor/Aktris Favorit Saya</h1>
      <ul>
        {aktorFavorit.map((aktor, index) => (
          <li key={index}>{aktor}</li>
        ))}
      </ul>
    </div>
  )
}