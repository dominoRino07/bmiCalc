import React, { useState } from 'react'

const BMICalc = () => {

    const [weight, setWeight] = useState(70)
    const [height, setHeight] = useState(180)

    const BMI = (weight / (height) ** 2) * 10000
    const minimalna = 18.5 * ((height / 100) ** 2)
    const maksymalna = 24.9 * ((height / 100) ** 2)

    return (
        <section className='w-[calc(100%-2rem)] max-w-xl mx-auto p-6 md:p-9 mt-10 md:mt-16 rounded-3xl bg-white/75 backdrop-blur-xl border border-white/80 ring-1 ring-emerald-900/5 shadow-xl shadow-emerald-950/5'>

            <header className='mb-7 border-b border-emerald-900/5 pb-5'>
                <div className='inline-flex items-center px-3 py-1 rounded-full bg-emerald-50/80 text-emerald-700 border border-emerald-200/50 text-xs font-medium tracking-wide mb-3'>
                    Zdrowie i sylwetka
                </div>
                <h1 className='text-2xl md:text-3xl font-semibold text-slate-800 tracking-tight'>
                    Kalkulator BMI
                </h1>
                <p className='text-sm font-normal text-slate-500 mt-1.5'>
                    Dostosuj suwaki poniżej, aby natychmiast obliczyć swój wskaźnik masy ciała.
                </p>
            </header>

            {/* INPUTY */}
            <section className='space-y-5'>

                <div className='p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/90 shadow-sm shadow-slate-200/30'>
                    <div className='flex justify-between items-center mb-3'>
                        <span className='text-sm font-medium text-slate-600'>Waga</span>
                        <span className='px-3 py-1 rounded-lg bg-emerald-50/90 text-emerald-700 font-semibold text-sm border border-emerald-200/60'>
                            {weight} kg
                        </span>
                    </div>

                    <input
                        className='w-full h-2 bg-slate-200/70 rounded-lg appearance-none accent-emerald-500 cursor-pointer'
                        type="range"
                        min={30}
                        max={150}
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                    />
                    <div className='flex justify-between text-xs text-slate-400 mt-2 font-normal'>
                        <span>30 kg</span>
                        <span>150 kg</span>
                    </div>
                </div>

                <div className='p-4 rounded-2xl bg-white/60 backdrop-blur-md border border-white/90 shadow-sm shadow-slate-200/30'>
                    <div className='flex justify-between items-center mb-3'>
                        <span className='text-sm font-medium text-slate-600'>Wzrost</span>
                        <span className='px-3 py-1 rounded-lg bg-emerald-50/90 text-emerald-700 font-semibold text-sm border border-emerald-200/60'>
                            {height} cm
                        </span>
                    </div>

                    <input
                        className='w-full h-2 bg-slate-200/70 rounded-lg appearance-none accent-emerald-500 cursor-pointer'
                        type="range"
                        min={120}
                        max={230}
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                    />
                    <div className='flex justify-between text-xs text-slate-400 mt-2 font-normal'>
                        <span>120 cm</span>
                        <span>230 cm</span>
                    </div>
                </div>

            </section>

            {/* BMI PANEL */}
            <section className='mt-6 p-7 bg-gradient-to-b from-white/75 to-emerald-50/35 backdrop-blur-md border border-white/90 rounded-2xl text-center shadow-sm shadow-emerald-950/5'>

                <p className='text-xs uppercase tracking-wider text-slate-400 font-medium mb-2'>
                    Twój wynik BMI
                </p>

                <span className='text-5xl font-semibold text-slate-800 tracking-tight block'>
                    {BMI.toFixed(2)}
                </span>

                <div className='mt-4 inline-block'>
                    {
                        BMI < 18.5
                            ? <span className='inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-rose-50/90 text-rose-600 border border-rose-200/60'>Niedowaga</span>
                            : BMI < 25
                                ? <span className='inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-50/90 text-emerald-700 border border-emerald-200/60'>Waga prawidłowa</span>
                                : BMI < 30
                                    ? <span className='inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-amber-50/90 text-amber-700 border border-amber-200/60'>Nadwaga</span>
                                    : <span className='inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-red-50/90 text-red-600 border border-red-200/60'>Otyłość</span>
                    }
                </div>

            </section>

            {/* ZAKRES WAGI */}
            <section className='mt-5 p-5 bg-emerald-50/40 backdrop-blur-md border border-emerald-200/50 rounded-2xl flex items-center justify-between'>

                <div>
                    <p className='text-xs font-medium uppercase tracking-wider text-emerald-700 mb-0.5'>
                        Sugerowany zakres
                    </p>
                    <p className='text-sm font-normal text-slate-500'>
                        Prawidłowa waga dla Twojego wzrostu
                    </p>
                </div>

                <p className='text-xl md:text-2xl font-semibold text-slate-800'>
                    {minimalna.toFixed(0)} – {maksymalna.toFixed(0)} <span className='text-sm font-medium text-emerald-700/70'>kg</span>
                </p>

            </section>

        </section>
    )
}

export default BMICalc