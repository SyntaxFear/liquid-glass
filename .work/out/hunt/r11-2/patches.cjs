const F = 'glass-action-button.tsx', S = `      <span role="status" className="sr-only">
        {state === 'pending' ? (pendingLabel ?? '') : state === 'success' ? (successLabel ?? '') : failed ? (errorLabel ?? '') : ''}
      </span>
`
module.exports = [[F, S + '    </Button>\n  )', '    </Button>\n' + S + '    </>\n  )'], [F, '  return (\n    <Button', '  return (\n    <>\n    <Button']]
