export default function Button({ type, onClick, children }) {
    return (
        <button type={type} onClick={onClick} className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-150 shadow-md shadow-indigo-200 cursor-pointer">
            {children}
        </button>
    );
}