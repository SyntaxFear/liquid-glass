const m: any = import.meta.glob('../../../../out/x4/demos/*.tsx', { eager: true })
export default Object.fromEntries(Object.entries(m).map(([k, v]: any) => [k.split('/').pop()!.slice(0, -4), v.default])) as any
