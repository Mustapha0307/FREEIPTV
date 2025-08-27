"use client";
import LoadingScreen from "@/components/LoadingScreen";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";

interface Channel {
  id: string;
  name: string;
  url: string;
  logo?: string;
  categories?: string[];
  //   id?: string;
}

export default function StreamPage() {
  const {category} = useParams();
  const searchParams = useSearchParams();
  const channelName = searchParams.get("channel");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [current, setCurrent] = useState<Channel | null>(null);
  const [open, setOpen] = useState(true);
  const [visible, setVisible] = useState(20);
  const [search, setSearch] = useState("");
  const [loading, setLoadindg] = useState(true);

  useEffect(() => {
    const fetchChannels = async () => {
      // setLoadindg(true);
      const res = await fetch(`../api/channels/${category}`);
      const data: Channel[] = await res.json();

      // let filtered = data;
      // if (category) {
      //   filtered = data.filter((ch) =>
      //     ch.categories?.includes( category as string)
      //   );
      // }

      setChannels(data);
      if (channelName) {
        const selected = data.find(
          (ch) => ch.id === channelName
        );
        setCurrent(selected || null);
      } else {
        setCurrent(data[0]);
      }
      setLoadindg(false);
    };
    
    fetchChannels();
    
  }, [category, channelName]);
  
  console.log(current?.url);
  
  const filteredChannels = channels.filter((ch) =>
    ch.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleLoadMore = () => {
    setVisible((prev) => prev + 20);
  };

  return (
    <>
    {loading ? (
      <LoadingScreen/>
    ):(
      <>
    <div className="flex h-[84dvh] bg-black text-white">
      {/* Sidebar */}
      <div
        className={`static top-0 left-0 h-full w-60 bg-gray-900 z-20 transform 
        ${open ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300`}
      >
        <h2 className="p-4 font-bold border-b border-gray-700 cursor-pointer" onClick={()=> setOpen(false)}>Channels</h2>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 bg-gray-800 text-white outline-none"
          placeholder="Search..."
        />
        <ul className="overflow-y-auto flex flex-col custom-scroolbar h-[calc(100%-100px)]">
          {filteredChannels.slice(0, visible).map((ch, i) => (
            <li
              key={i}
              onClick={() => {
                setCurrent(ch);
                setOpen(false);
              }}
              className={`p-3 cursor-pointer hover:bg-gray-700 ${
                current?.name === ch.name ? "bg-orange-700/55 order-0 " : "order-1"
              }`}
            >
              {ch.logo && (
                <Image
                height={50}
                width={30}
                  src={ch.logo}
                  alt={ch.name}
                  className="h-6 rounded-full inline-block mr-2"
                />
              )}
              {ch.name}
            </li>
          ))}
        </ul>
        <div className="flex w-60 items-center justify-center bg-gray-900 ">
        {visible < filteredChannels.length && (
          <div className={`text-center flex items-center ${visible < 20 ? "w-1/2" :"w-full"} justify-center `}>
          <button
          className=" bg-gray-800 w-full py-2 hover:bg-gray-700"
          onClick={handleLoadMore}
          >
            Load More
          </button>
            </div>
        )}
        {visible > 20  && (
          <div className="text-center flex items-center justify-center w-1/2 ">
            <button 
            onClick={() => setVisible(v => v - 20)}
            className="bg-red-800 cursor-pointer py-2 w-full hover:bg-red-700">
              Show Less
              </button> 
            </div>
        )}
        </div>
      </div>

      {/* Main */}
      <div className={` ${open === true ? "flex-1":"absolute w-[100dvw] left-0 top-0 h-full "} transition duration-500 flex flex-col`}>
        {/* Header */}
        <div className="flex items-center p-2 bg-gray-900">
          <button
            onClick={() => setOpen(!open)}
            className=" p-2 cursor-pointer bg-gray-800 rounded-lg"
            >
            ☰
          </button>
          <h1 className="ml-4 font-bold">{current?.name}</h1>
          <small className="ms-1 h-full flex items-end text-orange-500">{current?.categories}</small>
        </div>

        {/* Player */}
        <div className="flex-1 flex items-center justify-center transition duration-500 ">
          {current ? (
            <ReactPlayer 
            src={current.url}
            controls
            width="100%"
            height={`${open === true ? "80dvh": "90dvh"}`}
            />
            ) : (
            <p className="text-center">No stream selected.</p>
          )}
        </div>
      </div>
    </div>
    </>
    )}
    </>
  );
}
