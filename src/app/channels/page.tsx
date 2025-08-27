"use client"
import Image from "next/image"
import { useRouter } from "next/navigation"


const categories=[
    { id: "sports" , name: "Sports" , src: "/image/bgSports.jpg"},
    { id: "movies" , name: "Movies", src: "/image/bgMovies.jpg"},
    { id: "news" , name: "News", src: "/image/bgNews.jpg"}
]

export default function ChannelsPage(){
    const router = useRouter()
    return(
        <main className="p-6">
            <Image src="/image/bghome.jpg" alt="Background Home" width={100} height={100} className="absolute h-[90dvh] brightness-40 blur-[3px] top-0 left-0 z-[-1] w-screen" />
            <h1 className="text-2xl font-bold mb-6 text-center"> Choose A Category For Your Channel</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 absolute top-[22dvh] w-[95dvw] h-[75dvh]">
                {categories.map(cat =>(
                    <button className="flex flex-col items-center relative gap-4 h-[76dvh] cursor-pointer  group hover:shadow-orange-500 hover:shadow-md rounded-xl p-2 hover:border-orange-800 hover:border-2 focus:shadow-orange-500 focus:shadow-md focus:border-orange-800 focus:border-2" key={cat.id} onClick={()=> router.push(`/channels/${cat.id}`)}>
                    <Image src={cat.src} alt={cat.name} height={100} width={100} className="h-[100%] w-full brightness-10 group-focus:brightness-100 hover:brightness-100 rounded transition-brightness  duration-300"/>
                    <p
                    // key={cat.id}
                    // href={`/channels/${cat.id}`}
                    className="bg-gray-900/70 rounded relative font-bold bottom-[20dvh] w-[80%] p-6 text-center group-focus:bg-gray-700/70 backdrop-blur-[2px] text-2xl "
                    >
                        {cat.name}
                    </p>
                        </button>
                ))}
            </div>
        </main>
    )
}