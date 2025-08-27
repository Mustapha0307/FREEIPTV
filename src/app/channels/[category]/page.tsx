"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import LoadingScreen from "@/components/LoadingScreen";
import Image from "next/image";

interface Channel {
  id: string;
  name: string;
  logo: string;
  url: string;
  categories?: string[];
}

export default function CategoryPage() {
  const { category } = useParams()
  const [channels, setChannels] = useState<Channel[]>([])
  const [visible, setVisible] = useState(20)
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchChannels = async () => {
      const res = await fetch(`../api/channels/${category}`)
      const data: Channel[] = await res.json()

      // فلترة حسب التصنيف
      // let filtered = data
      // if (category) {
      //   filtered = data.filter(ch =>
      //     ch.categories?.includes(category as string)
      //   )
      // }

      setChannels(data) 
      setLoading(false) 
    }
    fetchChannels()
  }, [category])


  const filteredChannels = channels.filter(ch =>
    ch.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
    {loading && <LoadingScreen />}
    <main className="p-6 flex flex-col items-center">
      <div className="flex w-full justify-around items-center mb-3">
      <h1 className="text-2xl text-center capitalize mb-4">
        <strong className="underline me-1">Category:</strong> {category}
      </h1>

      <div className="text-center flex items-center justify-center ">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="w-full max-w-md p-2 rounded-lg border border-gray-600 bg-gray-900 text-white" placeholder="Search Your channel" />
        </div>
      </div>
      <div className="grid grid-cols-2 overflow-auto h-[63dvh] pe-2 custom-scroolbar md:grid-cols-4 gap-4">
        {filteredChannels.slice(0, visible).map((ch, i) => (
          <a
          key={i}
            href={`/watch/${category}?channel=${ch.id}`}
            target="_blank"
            className="bg-gray-800 cursor-pointer rounded-xl p-4 flex flex-col justify-between items-center hover:bg-gray-700"
          >
            {ch.logo && (
              <Image src={ch.logo} height={100} width={100} alt={ch.name} className=" mb-2 object-contain" />
            )}
            <span>{ch.name}</span>
          </a>
        ))}

        </div>
        <div className="w-[95dvw] flex items-center justify-center gap-2">
        {visible < channels.length && visible < filteredChannels.length && (
          <div className="text-center flex items-center justify-center  mt-4">
          <button
            onClick={() => setVisible(v => v + 20)}
            className="bg-blue-600 px-4 cursor-pointer py-2 rounded-lg hover:bg-blue-700"
            > Load More
            </button>
          </div>
        )}
          {visible > 20  && (
            <div className="text-center flex items-center justify-center  mt-4">
            <button 
            onClick={() => setVisible(v => v - 20)}
            className="bg-red-400 px-4 cursor-pointer py-2 rounded-lg hover:bg-red-500">
              Show Less
              </button> 
            </div>
        )}
        {visible >= channels.length && visible >= filteredChannels.length && filteredChannels.length > 0 && (
          <>
          <p className="text-center mt-4 text-gray-400">No more channels to load.</p> 
          </>
      )}
        
      </div>
    </main>
      </>
  )
}