const words = ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'Git & GitHub']

export default function Marquee() {
  const repeated = [...words, ...words]
  return (
    <div className="tech-marquee" aria-label="Technologies">
      <div className="tech-marquee-track">
        {repeated.map((word, index) => <span key={`${word}-${index}`}>{word}</span>)}
      </div>
    </div>
  )
}
