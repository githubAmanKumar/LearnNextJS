import Link from 'next/link'

export default function page() {
    const links = [
        {name:"Read in English",href:"/articles/breaking-news-123?lang=en"},
        {name:"Read in French",href:"/articles/breaking-news-123?lang=fr"},
    ]
  return (
    <div className='flex gap-4 flex-col items-center justify-center w-full h-[80vh]'>
      <h1>Articles</h1>
      <div className='flex gap-4'>
        {links.map((link)=>{
            return <Link href={link.href}>Article {link.name}</Link>
        })}
      </div>
    </div>
  )
}
