module.exports = [['glass-chart.tsx', `    own.current = index
    here.current = index !== null
    if (index !== value) setValue(index)`, `    const was = own.current
    own.current = index
    here.current = index !== null
    // (What was told here and a page of yours has not answered yet is taken back too.)
    if (index !== value || (was !== null && was !== index)) setValue(index)`]]
