export function MoodBoardItem({color, image, description}) {
  return (
    <div className="mood-board-item" style={{ backgroundColor: color }}>
      <img className="mood-board-image" src={image} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  )
}

export function MoodBoard() {
  const items = [
    {
      id: 1,
      color: "blue",
      image: "https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg",
      description: "Nothing special"
    },
    {
      id: 2,
      color: "grey",
      image: "https://cdn.freecodecamp.org/curriculum/labs/shore.jpg",
      description: "Nothing special"
    },
    {
      id: 3,
      color: "red",
      image: "https://cdn.freecodecamp.org/curriculum/labs/grass.jpg",
      description: "Nothing special"
    }
  ]
  
  return (
    <div className="mood-board">
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      {items.map(item => (
        <MoodBoardItem 
          key={item.id}
          color={item.color}
          image={item.image}
          description={item.description}
        />
      ))}
    </div>
  )
}
