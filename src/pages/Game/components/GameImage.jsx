import gameImage from '@/assets/images/game-hanbok-v2.png'

function GameImage({ copy, compact = false }) {
  return (
    <div
      className={`grid place-items-center overflow-hidden bg-white ${compact ? 'min-h-48 rounded-xl' : 'h-[280px] rounded-xl sm:h-[320px]'}`}
      data-game-image-slot
    >
      <img
        alt={copy.gameIllustration}
        className={`object-contain ${compact ? 'h-48 w-full max-w-[300px]' : 'h-[90%] w-[90%] max-w-[500px]'}`}
        src={gameImage}
      />
    </div>
  )
}

export default GameImage
