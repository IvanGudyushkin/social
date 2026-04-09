import Image from "next/image"
import Link from "next/link"
import Routes from "@/Routes/Routes"

export function Header() {
    return (
        <header className="w-full bg-black text-white">
            <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">

                <div className="flex items-center gap-2">
                    <Image
                        src="/favicon.ico"
                        alt="logo"
                        width={40}
                        height={40}
                    />
                    <span className="font-semibold text-lg">Transformitter</span>
                </div>
                <nav className="flex items-center gap-6">
                    {Routes.map((route) => (
                        <Link
                            key={route.name}
                            href={route.url}
                            className="text-sm text-gray-300 hover:text-white transition-colors duration-200"
                        >
                            {route.name}
                        </Link>
                    ))}
                </nav>

            </div>
        </header>
    )
}