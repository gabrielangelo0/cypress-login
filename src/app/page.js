"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

// Default export a React component so it can be dropped into a Next.js page
export default function ElegantLoginPage() {
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();

    router.push('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="container mx-auto">
        <div className="flex bg-white shadow-2xl rounded-2xl overflow-hidden">

          {/* LEFT - Branding / Illustration */}
          <aside className="hidden lg:flex w-1/2 bg-gradient-to-b from-indigo-600 via-violet-500 to-pink-500 text-white p-12 flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">AG</div>
                <div>
                  <h2 className="text-2xl font-semibold">Agile Studio</h2>
                  <p className="text-sm text-white/80">Design system · Authentication</p>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-3xl font-bold">Bem vindo de volta</h3>
                <p className="mt-4 text-white/90 max-w-xs">
                  Entre na sua conta para acessar dashboards, relatórios e ferramentas de produtividade.
                </p>

                <div className="mt-8 p-6 bg-white/10 rounded-xl backdrop-blur-md">
                  <h4 className="text-sm font-medium">Dica rápida</h4>
                  <p className="text-xs mt-2 text-white/80">Use seu e-mail institucional para receber permissões automáticas.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="mt-6 text-sm text-white/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p>© {new Date().getFullYear()} Agile Studio — Segurança e velocidade.</p>
            </motion.div>
          </aside>

          {/* RIGHT - Form */}
          <main className="w-full lg:w-1/2 p-8 md:p-12 bg-white">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-md mx-auto"
            >
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">Acesse sua conta</h1>
                <p className="text-sm text-gray-500 mt-2">Digite seu e-mail e senha para continuar</p>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600">E‑mail</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="seu@exemplo.com"
                    className="mt-1 w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600">Senha</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    id="senha"
                    className="mt-1 w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="h-4 w-4 rounded" />
                    <span className="text-gray-600">Lembrar de mim</span>
                  </label>
                  <a href="#" className="text-indigo-600 hover:underline">Esqueceu a senha?</a>
                </div>

                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow hover:shadow-lg transition-shadow"
                >
                  Entrar
                </button>

                <div className="flex items-center my-2">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="px-3 text-xs text-gray-400">ou entrar com</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button type="button" className="py-2 rounded-xl border flex items-center justify-center gap-2 hover:bg-gray-50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12" stroke="#EA4335" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 2v10l3 3" stroke="#4285F4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Google
                  </button>

                  <button type="button" className="py-2 rounded-xl border flex items-center justify-center gap-2 hover:bg-gray-50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12" stroke="#1DA1F2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 2v10l3 3" stroke="#14171A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    Twitter
                  </button>
                </div>

                <p className="text-center text-xs text-gray-500 mt-4">
                  Ainda não tem conta? <a href="#" className="text-indigo-600 font-medium">Criar conta</a>
                </p>
              </form>

              <footer className="mt-6 text-center text-xs text-gray-400">
                Ao continuar, você aceita nossos termos e políticas de privacidade.
              </footer>
            </motion.div>
          </main>

        </div>
      </div>
    </div>
  );
}
