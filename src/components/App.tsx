import { useState, useRef, useEffect } from "react";
import Confetti from 'react-confetti'
import Die from "./Die"
export type DiceType = {
  id: string,
  value: number,
  isHeld: boolean
}

function generateId(value: number, index: number) {
  return `${value.toString().repeat(5)}${index + 1}`
}
function generateDiceValue() {
  const totalNumbers = 6;
  return Math.ceil(Math.random() * totalNumbers)
}

function generateAllNewDice(): DiceType[] {
  return new Array(10).fill(0).map((value: number, index: number) => ({
    id: generateId(value, index),
    isHeld: false,
    value: generateDiceValue()
  })
  )
}

function App() {
  const [dice, setDice] = useState<DiceType[]>(() => generateAllNewDice())

  const buttonRef = useRef<HTMLButtonElement>(null);
  const gameWon = dice.every((die) => die.isHeld && die.value === dice[0].value);

  function rollDice() {
    setDice((prev) => {
      return prev.map(dice => {
        if (!dice.isHeld) {
          dice.value = generateDiceValue()
        }
        return dice
      })
    })
  }
  function holdDice(dieId: string) {
    setDice((prev) => {
      return prev.map(dice => {
        return (dice.id === dieId) ? {
          ...dice,
          isHeld: !dice.isHeld
        } : dice
      })

    })
  }

  useEffect(() => {
    if (gameWon) {
      buttonRef.current?.focus()
    }

  }, [gameWon])

  function initGame() {
    setDice(generateAllNewDice())

  }
  return (
    <>
      <main>
        {gameWon && <Confetti />}
        <h1 className="title">Tenzies</h1>
        <p className="instructions">Roll until all dice are the same.
          Click each die to freeze it at its current value between rolls.</p>
        <div className="dice-container">
          {dice.map((die) => <Die key={die.id} die={die} holdDice={holdDice} />)}
        </div>

        <button className="roll-button" ref={buttonRef} onClick={gameWon ? initGame : rollDice}>{gameWon ? 'New Game' : 'Roll'}</button>
      </main>

    </>
  )
}

export default App
