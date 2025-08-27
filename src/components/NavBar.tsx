import Link from "next/link";

export default function NavBar(){
    return(
        <nav className="flex justify-center gap-6 p-4 bg-gray-900/50  text-white">
            <Link href="/channels">Channels</Link>
            <Link href="/movies">Movies</Link>
            <Link href="/series">Series</Link>
        </nav>
    )
}