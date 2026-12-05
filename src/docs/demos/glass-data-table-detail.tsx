import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Trip = { id: string; trip: string; guide: string; days: number; price: number; about: string; meet: string }

const trips: Trip[] = [
  { id: 'kazbek', trip: 'Kazbek on foot', guide: 'Nino Beridze', days: 3, price: 340, about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.', meet: '07:30, Didube station' },
  { id: 'kakheti', trip: 'Wine in Kakheti', guide: 'Sandro Kiknadze', days: 2, price: 190, about: 'Three family cellars, a lunch at one of them, and a night in Sighnaghi over the Alazani valley.', meet: '09:00, Isani metro' },
  { id: 'svaneti', trip: 'Svaneti towers', guide: 'Mariam Pirveli', days: 5, price: 620, about: 'Mestia, the Chalaadi glacier and the towers of Ushguli, by minibus and on foot.', meet: '06:45, Tbilisi central station' },
  { id: 'coast', trip: 'Black Sea coast', guide: 'Levan Abashidze', days: 4, price: 410, about: 'Batumi, the botanical garden and the beaches to the south of it, with a day to do nothing.', meet: '08:00, Tbilisi central station' },
  { id: 'vardzia', trip: 'Caves of Vardzia', guide: 'Nino Beridze', days: 1, price: 85, about: 'The cave city and the fortress of Rabati, there and back in a long day.', meet: '07:00, Rustaveli 12' },
]

const columns: GlassDataTableColumn<Trip>[] = [
  { accessor: 'trip', header: 'Trip', sortable: true, cell: ({ trip }) => <span className="font-medium">{trip}</span> },
  { accessor: 'guide', header: 'Guide', sortable: true },
  { accessor: 'days', header: 'Days', sortable: true, align: 'end' },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price}` },
]

// Every row has more to say (`detail`): its arrow opens it, and what is under it makes room. Pull the
// line at the end of a column's name to make the column wider (`resizable`); from the keyboard, reach
// the line with Tab and use the arrow keys. A double click gives it its first width back.
export default function Demo() {
  return (
    <div className="flex min-h-[25rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Trips"
        columns={columns}
        data={trips}
        resizable
        detail={({ about, meet }) => (
          <div className="flex max-w-md flex-col gap-1 ps-7 text-neutral-600 dark:text-neutral-400">
            <p className="text-pretty">{about}</p>
            <p>Meet at {meet}</p>
          </div>
        )}
      />
    </div>
  )
}
