export default function PageHeader({ title = "Dashboard", breadcrumb = "Dashboard", children }) {
    return (
        <div 
            id="pageheader-container" 
            className="flex items-center justify-between px-6 py-8 bg-white/50 backdrop-blur-md border-b border-gray-100"
        >
            <div id="pageheader-left" className="space-y-1">
                {/* Breadcrumb dengan gaya muted & uppercase */}
                <nav id="breadcrumb-links" className="flex items-center text-xs font-bold tracking-widest text-blue-600 uppercase">
                    <span className="hover:text-blue-700 cursor-default transition-colors">
                        {breadcrumb}
                    </span>
                    {/* Kamu bisa menambah separator di sini jika breadcrumb-nya array */}
                </nav>

                {/* Title dengan font yang lebih tegas dan gelap */}
                <h1 id="page-title" className="text-4xl font-extrabold tracking-tight text-slate-900">
                    {title}
                </h1>
            </div>

           <div id="action-button">
                <button id="add-button" className="bg-hijau text-white px-4 py-2 rounded-lg">
		                Add Button
                        {children}
		            </button>
            </div>
        </div>
    );
}
