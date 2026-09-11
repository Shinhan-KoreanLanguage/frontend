import gameImage from '@/assets/images/game.png'

function GameImage({ copy, compact = false }) {
  return (
    <div
      className={`grid place-items-center overflow-hidden rounded-lg bg-white ${compact ? 'min-h-48' : 'h-[280px] sm:h-[320px]'}`}
      data-game-image-slot
    >
      <img
        alt={copy.gameIllustration}
        className={`object-contain ${compact ? 'h-52 w-full max-w-[320px]' : 'h-full w-full max-w-[450px]'}`}
        src={gameImage}
      />
    </div>
  )
}

export default GameImage
