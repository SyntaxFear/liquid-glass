import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
const offers = ['Kostenloser Versand', 'Kostenlose Lieferung', 'Livraison gratuite', 'Envío gratuito', 'Versandkostenfrei', 'Spedizione gratuita', 'Gratis verzending', 'Ücretsiz kargo', 'უფასო მიწოდება', 'Бесплатная доставка', '15 % Rabatt', 'Free delivery', '20% off', '全品送料無料キャンペーン', 'KOSTENLOSE LIEFERUNG', '-15%']
export const Words = () => <div className="grid w-[900px] grid-cols-2 gap-4">{offers.map((o) => <GlassCoupon key={o} offer={o} title={o} code="HALLO20" onApply={() => {}} />)}</div>
export const Phone = () => <div className="grid gap-3">{offers.slice(0, 5).map((o) => <GlassCoupon key={o} offer={o} title={o} code="HALLO20" onApply={() => {}} />)}</div>
