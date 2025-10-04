import React from 'react'
import Header from '../components/Header'

export default function Home(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto p-8">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-extrabold mb-4">Hire pre-vetted remote iOS developers in 48 hours</h1>
            <p className="text-lg mb-6">Talrn connects companies with top iOS developers. Build teams fast, hire with confidence.</p>
            <a href="/join" className="inline-block px-6 py-3 bg-black text-white rounded">Join as Developer</a>
          </div>
          <div>
            <div className="w-full h-64 bg-gradient-to-br from-slate-200 to-slate-300 rounded" />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">How it works</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded shadow">Screening & Vetting</div>
            <div className="p-6 bg-white rounded shadow">Technical Matching</div>
            <div className="p-6 bg-white rounded shadow">Fast Hiring</div>
          </div>
        </section>
      </main>
    </div>
  )
}
