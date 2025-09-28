import { PlayerCard } from '../PlayerCard'

export default function PlayerCardExample() {
  const handleAttack = () => {
    console.log('Attack triggered')
  }

  return (
    <div className="p-6 space-y-4 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Current Player */}
        <PlayerCard
          id="player1"
          name="You"
          health={85}
          maxHealth={100}
          charges={3}
          isEliminated={false}
          isCurrentPlayer={true}
          canBeAttacked={false}
        />
        
        {/* Attackable Player */}
        <PlayerCard
          id="player2"
          name="Alice"
          health={60}
          maxHealth={100}
          charges={1}
          isEliminated={false}
          isCurrentPlayer={false}
          canBeAttacked={true}
          onAttack={handleAttack}
        />
        
        {/* Healthy Player */}
        <PlayerCard
          id="player3"
          name="Bob"
          health={100}
          maxHealth={100}
          charges={2}
          isEliminated={false}
          isCurrentPlayer={false}
          canBeAttacked={false}
        />
        
        {/* Low Health Player */}
        <PlayerCard
          id="player4"
          name="Charlie"
          health={15}
          maxHealth={100}
          charges={0}
          isEliminated={false}
          isCurrentPlayer={false}
          canBeAttacked={true}
          onAttack={handleAttack}
        />
        
        {/* Eliminated Player */}
        <PlayerCard
          id="player5"
          name="Diana"
          health={0}
          maxHealth={100}
          charges={0}
          isEliminated={true}
          isCurrentPlayer={false}
          canBeAttacked={false}
        />
      </div>
    </div>
  )
}