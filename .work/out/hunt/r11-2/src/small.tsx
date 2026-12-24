export const Small = () => { const [rows, setRows] = useState(['Tea', 'Bread', 'Milk'])
  return <div className="flex flex-col items-start gap-6 p-20"><GlassButton>One</GlassButton><GlassActionButton onAction={() => log('ACTION')}>Add to cart</GlassActionButton>
    <GlassDialog><GlassDialogTrigger>Open the cart</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your cart</GlassDialogTitle>
      <GlassItemGroup variant="bare" aria-label="Lines">{rows.map((r) => <GlassItem key={r} title={r} actions={<GlassPopconfirm asChild title="Take it out?" onConfirm={() => setRows((x) => x.filter((y) => y !== r))}><GlassItemAction aria-label={`Out ${r}`}>Out</GlassItemAction></GlassPopconfirm>} />)}</GlassItemGroup>
      <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div> }
