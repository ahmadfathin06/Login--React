export default function Input({ name, label, type = "text", onChange, value, placeholder }) {

    return (
        <div className="flex flex-col gap-1.5">
            {label && <div>{label}</div>}
            <input className="text-sm font-medium text-slate-600 capitalize"
                type={type} //nilai awalnya typenya text
                name={name}
                onChange={onChange}
                value={value}
                placeholder={placeholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
        </div>
    );
}