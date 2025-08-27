export async function parseM3U(url: string){
    const res = await fetch(url)
    const text = await res.text()
    const lines = text.split("\n")

    const channels: {name: string; url: string; logo:string; group?: string}[] = []

    let current: any ={};
    for( const line of lines){
        if(line.startsWith("#EXTINF:")){
            const nameMatch = line.match(/,(.*)$/);
            const logoMatch = line.match(/tvg-logo="(.*?)"/)
            const groupMatch = line.match(/group-title="(.*?)"/)
            current ={
                name: nameMatch ? nameMatch[1] : "Unknown",
                logo: logoMatch ? logoMatch[1] : undefined,
                groupMatch: groupMatch ? groupMatch[1] : "Other"
            };
        } else if(line.startsWith("http")){
            current.url = line.trim();
            channels.push(current);
            current= {}
        }
    }
    return
}