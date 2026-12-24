import { Modal } from '@/components/modal'
export const generateStaticParams = () => [{ id: '1' }, { id: '2' }]
export default async function Page({ params }: any) { return <Modal title={`Photo ${(await params).id} in a dialog`}><p>words</p></Modal> }
