// motion removed

const Navbar = () => {
    return (
        <div className="nav-container container">
            <nav className="nav-pill">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xl outfit">
                        S
                    </div>
                    <span className="font-bold tracking-tight text-lg outfit">SRUTHY MURALI</span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <a href="#home" className="hover:text-black transition-colors">Home</a>
                    <a href="#about" className="hover:text-black transition-colors">About</a>
                    <a href="#projects" className="hover:text-black transition-colors">Projects</a>
                    <a href="#contact" className="hover:text-black transition-colors">Contact</a>
                </div>

                <button className="btn-dark text-sm py-2 px-6">
                    Book a call
                </button>
            </nav>
        </div>
    );
};

export default Navbar;
