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
                        alt="Palathadi Mosque"
                        className="w-full h-auto object-contain"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                        {/*<p className="text-white text-sm md:text-base font-semibold p-5">*/}
                        {/*    {lang === "ta"*/}
                        {/*        ? "பாலத்தடி பள்ளிவாசல் - 1956"*/}
                        {/*        : "Palathadi Mosque - Established 1956"}*/}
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
                                            வெலிகாமத்தில் அமைந்துள்ள பழமையான வரலாற்றுச் சிறப்புமிக்க கிராமமாக பாலத்தடி
                                            விளங்குகிறது. இக்கிராமம் சமூக ஒற்றுமை, மதப்பண்பாடு மற்றும் பாரம்பரியத்தின்
                                            அடையாளமாக
                                            அறியப்படுகிறது.
                                        </p>

                                        <p>
                                            வெலிகாமப் பிரதேசத்தில் உள்ள பாலத்தடி கிராமத்தில் முதல் முதலில் முஸ்லிம்
                                            மக்கள்
                                            குடியேறி வாழ்ந்து வந்தனர். இக்கிராமத்தின் அருகில் அமைந்திருந்த பாலத்தின்
                                            காரணமாக
                                            இப்பகுதி “பாலத்தடி” என அழைக்கப்பட்டது. ஆரம்ப காலங்களில் இப்பகுதி சிங்கள
                                            மக்களால்
                                            “கேளே ஏதண்ட " என்ற பெயரால் அறியப்பட்டு அது மருவி கொலேடண்ட என்று
                                            அழைக்கப்பட்டது.
                                        </p>

                                        <p>
                                            இந்த கிராமம் பழமையான குடியிருப்பாகவும், மக்கள் ஒன்றிணைந்து வாழ்ந்த
                                            சமூகமாகவும்
                                            விளங்கியது. இங்கு மக்கள் மத மற்றும் சமூக பண்பாட்டை தலைமுறையிலிருந்து
                                            தலைமுறைக்கு
                                            பரம்பரையாக பேணிக்காத்து வருகின்றனர்.
                                        </p>

                                        {/* Highlight */}
                                        <div
                                            className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
                                            <p className="italic text-emerald-900">
                                                1912 ஆம் ஆண்டு இக்கிராமத்தில் பள்ளிவாசல் நிறுவப்பட்டது. அதன் மூலம்
                                                இஸ்லாமிய கல்வி, மத நிகழ்வுகள் மற்றும் சமூக வளர்ச்சி பெரிதும் முன்னேற்றம்
                                                அடைந்தது.
                                            </p>
                                        </div>

                                        <p>
                                            இவ்வாறு பாலத்தடி கிராமம் தனது வரலாற்று முக்கியத்துவத்தையும் பண்பாட்டு
                                            பாரம்பரியத்தையும் தக்கவைத்துக் கொண்டு தொடர்ந்து வளர்ச்சி பெற்று வருகிறது.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="text-xl font-bold text-emerald-900">
                                            📜 Our History
                                        </p>

                                        <p>
                                            Palathadi is a historically significant village located in the ancient town
                                            of Weligama. It is well known for its strong sense of community, religious
                                            values, and cultural heritage.
                                        </p>

                                        <p>
                                            The village of Palathadi was primarily settled by Muslim communities. The
                                            name “Palathadi” is believed to have originated due to a bridge located near
                                            the area. In earlier times, the area was also known as “Malai Enda,” which
                                            later evolved into “Palathadi” over time.
                                        </p>

                                        <p>
                                            This village has long been recognized as a traditional settlement where
                                            people lived in unity and harmony. The residents have preserved their
                                            religious and cultural values, passing them down through generations.
                                        </p>

                                        {/* Highlight */}
                                        <div
                                            className="bg-emerald-50 p-6 rounded-2xl border-l-4 border-emerald-600 shadow-sm">
                                            <p className="italic text-emerald-900 font-medium">
                                                In 1912, a mosque was established in the village, which played a key
                                                role in the development of Islamic education and community activities.
                                            </p>
                                        </div>

                                        <p>
                                            Today, Palathadi continues to grow while preserving its rich history and
                                            cultural identity.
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