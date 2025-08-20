// this is a hook!
import { ReactElement } from "react";
import { useState } from "react";

// getting array of ReactElements
export function useMultistepForm(steps: ReactElement[]) {
    // keep track of what step we are currently on 
    const[current_step_index, setCurrentStepIndex] = useState(0)

    function next() {
        setCurrentStepIndex(i => {
            if (i >= steps.length - 1) return i
            return i+1
        })
    }

    function back() {
        setCurrentStepIndex(i => {
            if (i <= 0) return i
            return i-1
        })
    }

    function goTo(index: number) {
        setCurrentStepIndex(index)
    }

    return {
        current_step_index,
        step: steps[current_step_index],
        steps,
        is_first_step: current_step_index === 0,
        is_last_step: current_step_index === steps.length - 1,
        goTo,
        next,
        back
    }
}