export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b bg-white/80 px-8 py-5 backdrop-blur">
            <h1 className="text-2xl font-bold">
                Adnan Kosumi
            </h1>

            <div className="flex gap-6 text-gray-600">
                <a
                    href="#about"
                    className="relative transition duration-300 hover:text-blue-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                    About
                </a>

                <a
                    href="#skills"
                    className="relative transition duration-300 hover:text-blue-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                    Skills
                </a>

                <a
                    href="#projects"
                    className="relative transition duration-300 hover:text-blue-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                    Projects
                </a>

                <a
                    href="#contact"
                    className="relative transition duration-300 hover:text-blue-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                    Contact
                </a>
            </div>
        </nav>
    );
}