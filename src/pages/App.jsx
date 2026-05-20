import Button from "../../components/Button";
import Input from "../../components/Input";
import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClick = (e) => {
    e.preventDefault();
    console.log(form)
    alert(`Hallo user dengan email: ${form.email} dan password: ${form.password}`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white from-blue-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden w-full max-w-md">
        <div className="bg-blue-600 from-blue-600 to-purple-600 text-white px-8 py-12 text-center">
          <h1 className="text-3xl font-bold mb-2">Login</h1>
          <p className="text-sm font-light opacity-90">Selamat datang kembali</p>
        </div>

        <form className="p-8 flex flex-col gap-6">
          <Input
            label="email"
            name="email"
            value={form.email}
            type="email"
            onChange={handleChange}
            placeholder="Masukan email anda"
          />

          <Input
            label="password"
            name="password"
            value={form.password}
            type="password"
            onChange={handleChange}
            placeholder="Masukan password anda"
          />

          <Button type="submit" onClick={handleClick}>
            Login
          </Button>
        </form>

        <div className="px-8 py-6 text-center border-t border-gray-100 bg-gray-50">
          <p className="text-sm text-gray-600">
            Belum punya akun? <a href="#" className="text-blue-600 font-semibold hover:text-purple-600 transition">Daftar sekarang</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
