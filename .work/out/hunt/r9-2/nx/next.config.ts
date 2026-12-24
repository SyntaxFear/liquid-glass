import createNextIntlPlugin from 'next-intl/plugin'
export default createNextIntlPlugin('./i18n/request.ts')({ typescript: { ignoreBuildErrors: true }, cacheComponents: process.env.CC === '1', distDir: process.env.CC === '1' ? '.next-cc' : '.next' } as any)
