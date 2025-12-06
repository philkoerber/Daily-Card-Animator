import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import StarfieldBackground from './StarfieldBackground'
import './App.css'

// Constants
const CARD_SIZE = {
  width: 200,
  height: 344
} as const

const BACK_IMAGE = '/Back.jpg'

const FLIP_DURATION = 3
const BORDER_RADIUS_RATIO = 0.05
const SCALE_DURATION = 20 // 20 seconds for scaling when revealed
const SCALE_FACTOR = 1.3 // Scale to 1.2x when revealed

// Animation configuration
const FLIP_ANIMATION = {
  duration: FLIP_DURATION,
  ease: 'easeInOut' as const
} as const

// List of all card images (excluding Back.jpg and vite.svg)
const CARD_IMAGES = [
  'Ace Of Cups.jpg',
  'Ace Of Pentacles.jpg',
  'Ace Of Swords.jpg',
  'Ace Of Wands.jpg',
  'Death.jpg',
  'Eight Of Cups.jpg',
  'Eight Of Pentacles.jpg',
  'Eight Of Swords.jpg',
  'Eight Of Wands.jpg',
  'Five Of Cups.jpg',
  'Five Of Pentacles.jpg',
  'Five Of Swords.jpg',
  'Five Of Wands.jpg',
  'Four Of Cups.jpg',
  'Four Of Pentacles.jpg',
  'Four Of Swords.jpg',
  'Four Of Wands.jpg',
  'Judgement.jpg',
  'Justice.jpg',
  'King Of Cups.jpg',
  'King Of Pentacles.jpg',
  'King Of Swords.jpg',
  'King Of Wands.jpg',
  'Knight Of Cups.jpg',
  'Knight Of Pentacles.jpg',
  'Knight Of Swords.jpg',
  'Knight Of Wands.jpg',
  'Nine Of Cups.jpg',
  'Nine Of Pentacles.jpg',
  'Nine Of Swords.jpg',
  'Nine Of Wands.jpg',
  'Page Of Cups.jpg',
  'Page Of Pentacles.jpg',
  'Page Of Swords.jpg',
  'Page Of Wands.jpg',
  'Queen Of Cups.jpg',
  'Queen Of Pentacles.jpg',
  'Queen Of Swords.jpg',
  'Queen Of Wands.jpg',
  'Seven Of Cups.jpg',
  'Seven Of Pentacles.jpg',
  'Seven Of Swords.jpg',
  'Seven Of Wands.jpg',
  'Six Of Cups.jpg',
  'Six Of Pentacles.jpg',
  'Six Of Swords.jpg',
  'Six Of Wands.jpg',
  'Strength.jpg',
  'Temperance.jpg',
  'Ten Of Cups.jpg',
  'Ten Of Pentacles.jpg',
  'Ten Of Swords.jpg',
  'Ten Of Wands.jpg',
  'The Chariot.jpg',
  'The Devil.jpg',
  'The Emperor.jpg',
  'The Empress.jpg',
  'The Fool.jpg',
  'The Hanged Man.jpg',
  'The Hermit.jpg',
  'The Hierophant.jpg',
  'The High Priestess.jpg',
  'The Lovers.jpg',
  'The Magician.jpg',
  'The Moon.jpg',
  'The Star.jpg',
  'The Sun.jpg',
  'The Tower.jpg',
  'The World.jpg',
  'Three Of Cups.jpg',
  'Three Of Pentacles.jpg',
  'Three Of Swords.jpg',
  'Three Of Wands.jpg',
  'Two Of Cups.jpg',
  'Two Of Pentacles.jpg',
  'Two Of Swords.jpg',
  'Two Of Wands.jpg',
  'Wheel Of Fortune.jpg'
] as const

// Utility functions
const getCardImagePath = (cardName: string): string => {
  return `/${encodeURIComponent(cardName)}`
}

const getRandomCardPath = (): string => {
  const randomIndex = Math.floor(Math.random() * CARD_IMAGES.length)
  return getCardImagePath(CARD_IMAGES[randomIndex])
}

interface CardProps {
  isFlipped: boolean
  onFlip: () => void
  frontImage?: string
  backImage?: string
}

const Card: React.FC<CardProps> = ({ isFlipped, onFlip, frontImage, backImage }) => {
  const borderRadius = useMemo(
    () => Math.min(CARD_SIZE.width, CARD_SIZE.height) * BORDER_RADIUS_RATIO,
    []
  )

  const frontStyle = useMemo<React.CSSProperties>(
    () => ({
      borderRadius: `${borderRadius}px`,
      ...(frontImage && {
        backgroundImage: `url(${frontImage})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover'
      })
    }),
    [borderRadius, frontImage]
  )

  const backStyle = useMemo<React.CSSProperties>(
    () => ({
      borderRadius: `${borderRadius}px`,
      ...(backImage && {
        backgroundImage: `url(${backImage})`,
        backgroundPosition: 'center',
        backgroundSize: '100% 100%'
      })
    }),
    [borderRadius, backImage]
  )

  const cardStyle = useMemo(
    () => ({
      width: CARD_SIZE.width,
      aspectRatio: `${CARD_SIZE.width} / ${CARD_SIZE.height}`
    }),
    []
  )

  const scaleValue = isFlipped ? 1 : SCALE_FACTOR
  const scaleTransition = isFlipped
    ? { duration: 0 } // Instant when flipping back
    : {
      duration: SCALE_DURATION,
      ease: 'easeOut' as const
    } // 20 seconds when revealing

  return (
    <div className="flip-card cursor-pointer" style={cardStyle} onClick={onFlip}>
      <motion.div
        className="flip-card-inner"
        initial={false}
        animate={{
          rotateY: isFlipped ? 180 : 360,
          scale: scaleValue
        }}
        transition={{
          rotateY: FLIP_ANIMATION,
          scale: scaleTransition
        }}
      >
        <div
          className={`flip-card-front ${frontImage ? 'has-image' : ''}`}
          style={frontStyle}
        />
        <div
          className={`flip-card-back ${backImage ? 'has-image' : ''}`}
          style={backStyle}
        />
      </motion.div>
    </div>
  )
}

function App() {
  const [isFlipped, setIsFlipped] = useState(true)
  const [frontImage, setFrontImage] = useState<string>('')

  // Select a random card on mount (when page refreshes)
  useEffect(() => {
    setFrontImage(getRandomCardPath())
    setIsFlipped(true)
  }, [])

  const handleFlip = () => {
    setIsFlipped((prev) => !prev)
  }

  return (
    <div className="app-container">
      <StarfieldBackground starCount={1000} speed={0.02} starColor="#ffffff" />
      <div className="card-wrapper">
        <Card
          isFlipped={isFlipped}
          onFlip={handleFlip}
          frontImage={frontImage}
          backImage={BACK_IMAGE}
        />
      </div>
    </div>
  )
}

export default App
