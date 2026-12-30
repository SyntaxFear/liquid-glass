module.exports = [
  // Address Input: taken away while the chosen address is fetched, it told the rest of it all the same.
  ['glass-address-input.tsx', '.then(() => address(mine.signal))', '.then(async () => {\n        const found = await address(mine.signal)\n        mine.signal.throwIfAborted()\n        return found\n      })'],
  // Download Button: come back in an <Activity>, it went on saying that it downloads what was stopped as it left.
  ['glass-download-button.tsx', '      run?.abort()\n    },\n    [],', "      run?.abort()\n      if (run) setSaid('idle')\n    },\n    [],"],
  // The pads: a key that runs stops as the window loses the focus.
  ['glass-keys.tsx', "    keepsTap(ref.current)\n    return () => {\n      for (const { timer } of held.values()) clearTimeout(timer)\n      held.clear()", "    keepsTap(ref.current)\n    const still = () => {\n      for (const { timer } of held.values()) clearTimeout(timer)\n    }\n    window.addEventListener('blur', still)\n    return () => {\n      still()\n      window.removeEventListener('blur', still)\n      held.clear()"],
]
