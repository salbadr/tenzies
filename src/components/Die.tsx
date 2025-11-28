import type { DiceType } from "./App";

type DieProps = {
    holdDice: (id: string) => void;
    die: DiceType
}


export default function Die({ die, holdDice }: DieProps) {

    return (
        <button
            className={die.isHeld ? 'dice is-held' : 'dice'}
            onClick={() => holdDice(die.id)}
            aria-pressed={die.isHeld}
            aria-label={
                `Die with value ${die.value}, ${die.isHeld ? "held" : "not held"}`
            }
        >
            {die.value}
        </button>
    )
}