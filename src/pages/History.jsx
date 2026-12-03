import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function History() {
    const [lang, setLang] = useState("en");

    return (
        <div className="bg-white min-h-screen w-full">

            <div className="pt-16 md:pt-20 pb-24 px-5 sm:px-6 md:px-10 max-w-6xl mx-auto">


                    {/* 🌙 LANGUAGE TOGGLE */}
                    {/* TITLE + LANGUAGE (TOP RIGHT) */}
                    <div className="flex items-center justify-between mb-12">

                        {/* Title */}
                        <div>
                            <h1 className="text-3xl md:text-5xl font-black text-slate-900">
                                {lang === "ta" ? "எங்கள் வரலாறு" : "Our History"}
                            </h1>
                            <div className="h-1 w-14 bg-emerald-500 mt-2 rounded-full"></div>
                        </div>

                        {/* Language Toggle */}
                        <div
                            className="inline-flex p-1 bg-white/60 backdrop-blur-md rounded-full border border-emerald-200 shadow-sm">
                            <button
                                onClick={() => setLang("en")}
                                className={`px-5 py-1.5 rounded-full text-xs md:text-sm font-bold transition-all ${
                                    lang === "en"
                                        ? "bg-emerald-600 text-white shadow-md"
                                        : "text-emerald-800 hover:bg-emerald-100"
                                }`}
                            >
                                English
                            </button>

                            <button
                                onClick={() => setLang("ta")}
                                className={`px-5 py-1.5 rounded-full text-xs md:text-sm font-bold transition-all ${
                                    lang === "ta"
                                        ? "bg-emerald-600 text-white shadow-md"
                                        : "text-emerald-800 hover:bg-emerald-100"
                                }`}
                            >
                                தமிழ்
                            </button>
                        </div>

                    </div>

                    {/* 🖼 HERO IMAGE */}
                <motion.div
                    initial={{opacity: 0, scale: 0.97}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{duration: 0.8}}
                    className="relative mb-14 rounded-3xl overflow-hidden shadow-2xl"
                >
                    <img
                        src="/mosque-old.jpeg"
                        alt="Zaviyathul Khairiya Jumua'h Masjid Heritage"
                        className="w-full h-auto object-contain"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                        {/*<p className="text-white text-sm md:text-base font-semibold p-5">*/}
                        {/*    {lang === "ta"*/}
                        {/*        ? "ஸாவியத்துல் கைரியா ஜும்ஆ மஸ்ஜித் - கொழும்பு 15"*/}
                        {/*        : "Zaviyathul Khairiya Jumua'h Masjid - Colombo 15"}*/}
                        {/*</p>*/}
                    </div>
                </motion.div>

                {/* 📜 CONTENT */}
                <AnimatePresence mode="wait">
                <motion.div
                            key={lang}
                            initial={{opacity: 0, y: 20}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -20}}
                            transition={{duration: 0.5}}
                            className="bg-white border border-gray-200 shadow-md p-5 md:p-12 rounded-[2rem] mx-1 sm:mx-0"
                        >
                            <div
                                className="space-y-6 md:space-y-8 text-slate-700 leading-relaxed md:leading-[1.9] text-base md:text-lg text-justify">

                                {lang === "ta" ? (
                                    <>
                                        <p className="text-xl font-bold text-emerald-900">
                                            📜 எங்கள் வரலாறு
                                        </p>

                                        <p>
                                            கொழும்பு 15, மட்டக்குளி பிரதேசத்தில் உள்ள 22, ஸாவியா லேன் பகுதியில் அமைந்துள்ள
                                            ஸாவியத்துல் கைரியா ஜும்ஆ மஸ்ஜித் வரலாற்றுச் சிறப்புமிக்கதும் சமூக
                                            ஒற்றுமையின் அடையாளமுமான ஒரு பள்ளிவாசலாகத் திகழ்கிறது.
                                        </p>

                                        <p>
                                            கொழும்பின் வடக்குப் பகுதியான மட்டக்குளி மற்றும் முகத்துவாரம் (Modara)
                                            பகுதிகளில் நீண்ட காலமாக முஸ்லிம் சமூகத்தின் ஆன்மீக மற்றும் சமூக
                                            மையமாக இப்பள்ளிவாசல் விளங்கி வருகிறது. “ஸாவியா” என்ற பெயர் ஆன்மீக
                                            நினைவூட்டல் (திக்ர்), இஸ்லாமிய கல்வி மற்றும் ஆன்மீகக் கூடுகைகளின்
                                            பாரம்பரியத்திலிருந்து உருவானதாகும்; இப்பள்ளிவாசலின் பெயராலேயே
                                            இவ்வீதி “ஸாவியா லேன்” என அழைக்கப்படுகிறது.
                                        </p>

                                        <p>
                                            தலைமுறை தலைமுறையாக மட்டக்குளி மற்றும் கொழும்பு 15 சுற்றுவட்டார
                                            மக்களின் மார்க்கத் தேவைகள், சமூக நலத் திட்டங்கள் மற்றும் இஸ்லாமியப்
                                            பண்பாட்டைப் பேணும் முக்கிய மையமாக இப்பள்ளிவாசல் செயல்பட்டு வருகிறது.
                                        </p>

                                        {/* Highlight */}
                                        <div
                                            className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
                                            <p className="italic text-emerald-900">
                                                இலங்கை முஸ்லிம் சமய பண்பாட்டலுவல்கள் திணைக்களத்தில்
                                                (பதிவு இலக்கம்: R/700/C.58) உத்தியோகபூர்வமாகப் பதிவு செய்யப்பட்டுள்ள
                                                இப்பள்ளிவாசலில் ஐங்காலத் தொழுகைகள், ஜும்ஆப் பிரசங்கங்கள், பயான்
                                                சொற்பொழிவுகள் மற்றும் மத்ரஸா கல்வித் திட்டங்கள் தொடர்ந்து
                                                நடைபெற்று வருகின்றன.
                                            </p>
                                        </div>

                                        <p>
                                            இவ்வாறு ஸாவியத்துல் கைரியா ஜும்ஆ மஸ்ஜித் தனது பாரம்பரிய
                                            முக்கியத்துவத்தையும் பண்பாட்டு அடையாளத்தையும் தக்கவைத்துக் கொண்டு,
                                            இன்று நவீன டிஜிட்டல் சேவைகளுடன் தொடர்ந்து வளர்ச்சி பெற்று வருகிறது.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="text-xl font-bold text-emerald-900">
                                            📜 Our History
                                        </p>

                                        <p>
                                            Zaviyathul Khairiya Jumua'h Masjid—widely known locally as Zaviya
                                            Jumua'h Masjid—is a cherished religious and community landmark located
                                            at 22, Zaviya Lane in Mattakkuliya, Colombo 15, Sri Lanka.
                                        </p>

                                        <p>
                                            Rooted in the rich Islamic heritage of northern Colombo's coastal and
                                            Kelani River neighborhood across Mattakkuliya and Modara, the street
                                            itself ("Zaviya Lane") derives its name from the historic masjid. In
                                            Islamic tradition, a Zaviya refers to a dedicated center of spiritual
                                            remembrance (Dhikr), religious scholarship, and community fellowship.
                                        </p>

                                        <p>
                                            For generations, the residents of Mattakkuliya and greater Colombo 15
                                            have preserved their faith and cultural harmony around this masjid,
                                            passing down devotion, education, and mutual care from one generation
                                            to the next.
                                        </p>

                                        {/* Highlight */}
                                        <div
                                            className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
                                            <p className="italic text-emerald-900 font-medium">
                                                Officially registered under the Department of Muslim Religious and
                                                Cultural Affairs of Sri Lanka (Reg. No: R/700/C.58), Zaviyathul
                                                Khairiya Jumua'h Masjid serves the community through five daily
                                                prayers, Friday Jumu'ah sermons, Bayan lectures, and Madrasah education.
                                            </p>
                                        </div>

                                        <p>
                                            Today, Zaviyathul Khairiya Jumua'h Masjid continues to grow while
                                            preserving its sacred heritage and serving every family in Colombo 15
                                            with modern digital transparency.
                                        </p>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

        </div>
    );
}