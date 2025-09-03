import Image from "next/image";
import { Roboto } from 'next/font/google'
import { Raleway } from 'next/font/google'

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-raleway', 
})


export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[linear-gradient(to_bottom,_#ADC6FB,_#0C40B2)] px-4">

    {/* bloco do login */}
    <div className="w-full max-w-sm bg-white h-120 flex flex-col items-center p-8 md:p-10 rounded-lg shadow-lg">
      
      {/* título */}
      <span className="text-[#354446] font-semibold tracking-wide mb-25">LOGIN</span>
  
      {/* campo usuário */}
      <label className="w-full mb-10 flex items-center justify-between border-b border-gray-300 focus-within:border-blue-600">
        <input
          id="usuario"
          type="text"
          className="flex-grow outline-none py-2 text-gray-700 placeholder-gray-400"
          placeholder="Usuário"
        />
        <img src="/user.svg" alt="Usuário" className="w-5 h-5 opacity-70" />
      </label>
  
      {/* campo senha */}
      <label className="w-full mb-25 flex items-center justify-between border-b border-gray-300 focus-within:border-blue-600">
        <input
          id="senha"
          type="password"
          className="flex-grow outline-none py-2 text-gray-700 placeholder-gray-400"
          placeholder="Senha"
        />
        <img src="/loginPassword.png" alt="Senha" className="w-4 h-3.5 opacity-100" />
      </label>
  
      {/* botão */}
      <button className="w-full bg-[#222] text-white rounded-full py-3 font-medium tracking-wide hover:bg-black transition">
        ENTRAR
      </button>
  
    </div>
  </div>
  

  
  );
}
