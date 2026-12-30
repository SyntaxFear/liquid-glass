import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'

const [language, setLanguage] = useState('en')

export default function X() { return (<>
<GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} value={language} onValueChange={setLanguage} />

</>) }
