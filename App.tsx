import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  ChevronRight, 
  ChevronLeft, 
  ShieldAlert, 
  Skull, 
  Scale, 
  Gavel, 
  TrendingUp, 
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  Map as MapIcon,
  Swords,
  BookX
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

// --- Types ---

type Chapter = 'cover' | 'intro' | 'methodology' | 'results' | 'discussion' | 'conclusion';

// --- Data ---

const HOMICIDE_DATA = [
  { year: 2006, rate: 8, complaints: 182 },
  { year: 2007, rate: 10, complaints: 380 },
  { year: 2008, rate: 12, complaints: 560 },
  { year: 2009, rate: 15, complaints: 980 },
  { year: 2010, rate: 20, complaints: 1250 },
  { year: 2011, rate: 24, complaints: 1695 }, // Peak complaints
  { year: 2012, rate: 22, complaints: 1500 },
  { year: 2018, rate: 29, complaints: 1100 }, // Historic high rate
  { year: 2024, rate: 26, complaints: 1200 },
];

const LETHALITY_DATA = [
  { name: 'Policía', civiliansKilledPerWounded: 4.8 },
  { name: 'Ejército', civiliansKilledPerWounded: 7.9 }, // 7.9 killed for every wounded
];

const TIMELINE_EVENTS = [
  { year: 2006, title: "Guerra contra el Narcotráfico", desc: "Felipe Calderón despliega 48k soldados. Comienzan los 'Operativos Conjuntos'.", icon: <Swords size={20} /> },
  { year: 2017, title: "Ley de Seguridad Interior", desc: "Peña Nieto intenta normalizar el rol militar. Posteriormente anulada por la SCJN.", icon: <Gavel size={20} /> },
  { year: 2020, title: "Acuerdo Militarista", desc: "AMLO emite acuerdo para uso de FF.AA. en seguridad pública. Se despliega la Guardia Nacional (281k).", icon: <ShieldAlert size={20} /> },
  { year: 2024, title: "Reforma Constitucional", desc: "Reforma al Art. 129 permite rol militar permanente en tiempos de paz.", icon: <BookX size={20} /> },
];

// --- Components ---

const Button = ({ children, onClick, variant = 'primary', className = '' }: { children?: React.ReactNode, onClick: () => void, variant?: 'primary' | 'secondary' | 'outline', className?: string }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-semibold transition-all duration-200 active:scale-95 shadow-md flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-red-800 text-amber-50 hover:bg-red-900 border border-red-900",
    secondary: "bg-slate-700 text-white hover:bg-slate-800",
    outline: "bg-transparent border-2 border-slate-600 text-slate-700 hover:bg-slate-100"
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const PopUpElement = ({ children, delay = 0, className = "" }: { children?: React.ReactNode, delay?: number, className?: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100 + delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 translate-y-0 rotate-x-0' : 'opacity-0 translate-y-8 rotate-x-90'} origin-bottom ${className}`}>
      {children}
    </div>
  );
};

// --- Page Components ---

const CoverPage = ({ onOpen }: { onOpen: () => void }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8 border-4 border-double border-amber-900/40 bg-amber-50/50 rounded-lg shadow-inner">
    <div className="mb-8 p-6 bg-red-900 text-amber-50 rounded-full shadow-2xl transform hover:scale-105 transition-transform duration-500">
      <Scale size={64} strokeWidth={1.5} />
    </div>
    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4 serif tracking-wide">
      ¿Quién Sostiene las Riendas del Poder en el Caos?
    </h1>
    <h2 className="text-xl md:text-2xl text-slate-700 italic serif mb-8">
      Militarización y el Estado de Excepción <em>De Facto</em> en México
    </h2>
    <p className="text-slate-600 mb-12 max-w-md">
      Análisis interactivo basado en el artículo de<br/><strong>Daniel E. Torres-Checa (2025)</strong>
    </p>
    <Button onClick={onOpen} variant="primary" className="text-xl px-8 py-3 animate-bounce">
      Abrir Libro <BookOpen className="ml-2" />
    </Button>
  </div>
);

const Introduction = () => {
  const [voted, setVoted] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <PopUpElement>
        <h2 className="text-3xl font-bold text-red-900 serif border-b-2 border-red-900/20 pb-2 mb-4">
          El Gancho: Un Estado de Violencia
        </h2>
      </PopUpElement>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Map Visualization */}
        <PopUpElement delay={200} className="relative group">
          <div className="bg-slate-200 rounded-lg p-6 min-h-[250px] flex items-center justify-center relative overflow-hidden border border-slate-300 shadow-inner">
            <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Flag_map_of_Mexico.svg/1200px-Flag_map_of_Mexico.svg.png')] bg-center bg-cover grayscale" />
            
            <div className="relative z-10 text-center space-y-4">
              <div className="bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm">
                <div className="flex items-center justify-center text-red-600 font-bold text-3xl mb-1">
                  <Skull className="mr-2" /> 350,000+
                </div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Homicidios (2006-2024)</p>
              </div>
              <div className="bg-white/90 p-4 rounded-lg shadow-lg backdrop-blur-sm">
                <div className="flex items-center justify-center text-slate-700 font-bold text-3xl mb-1">
                  <AlertTriangle className="mr-2" /> 100,000+
                </div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Desaparecidos</p>
              </div>
            </div>
            {/* Animated Dots simulating violence */}
            {[...Array(5)].map((_, i) => (
              <div key={i} className="absolute w-3 h-3 bg-red-500 rounded-full animate-ping" style={{ top: `${Math.random() * 80 + 10}%`, left: `${Math.random() * 80 + 10}%`, animationDuration: `${Math.random() * 2 + 1}s` }} />
            ))}
          </div>
          <p className="text-xs text-right text-slate-400 mt-1">Fuente: INEGI 2024</p>
        </PopUpElement>

        {/* Theory Card */}
        <PopUpElement delay={400}>
          <div className="bg-amber-100 border-l-4 border-amber-600 p-4 rounded shadow-md h-full">
            <h3 className="font-bold text-amber-800 flex items-center mb-2">
              <BookOpen size={16} className="mr-2" /> La Teoría de la Excepción
            </h3>
            <p className="text-sm text-amber-900 serif leading-relaxed">
              <strong>Carl Schmitt:</strong> "Soberano es quien decide sobre la excepción."
              <br/><br/>
              <strong>Giorgio Agamben:</strong> Cuando el "Estado de Excepción" se convierte en la regla, la democracia se desvanece.
              <br/><br/>
              <em>Pregunta:</em> ¿Ha entrado México en un estado de excepción permanente sin declararlo formalmente?
            </p>
          </div>
        </PopUpElement>
      </div>

      <PopUpElement delay={600}>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 mt-4">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Encuesta Inicial: ¿Militarización = Estado de Excepción?</h3>
          {!voted ? (
            <div className="flex gap-4">
              <Button onClick={() => setVoted('yes')} className="flex-1 py-4">Sí, De Facto</Button>
              <Button onClick={() => setVoted('no')} variant="outline" className="flex-1 py-4">No, es seguridad pública</Button>
            </div>
          ) : (
            <div className="bg-green-50 text-green-800 p-4 rounded-lg flex items-center animate-pulse">
              <CheckCircle2 className="mr-2" />
              <span>
                <strong>Opinión Registrada.</strong> Torres-Checa argumenta que es un Estado de Excepción <em>De Facto</em> porque los derechos se suspenden en la práctica, aunque no en la ley.
              </span>
            </div>
          )}
        </div>
      </PopUpElement>
    </div>
  );
};

const Methodology = () => {
  const [sliderVal, setSliderVal] = useState(50);
  const [selectedModel, setSelectedModel] = useState<'business' | 'accommodation' | null>(null);

  return (
    <div className="space-y-8">
      <PopUpElement>
        <h2 className="text-3xl font-bold text-red-900 serif border-b-2 border-red-900/20 pb-2">
          Metodología: El Marco Teórico
        </h2>
      </PopUpElement>

      {/* Decision Tree / Models */}
      <PopUpElement delay={200}>
        <div className="bg-slate-50 p-6 rounded-xl shadow-md border border-slate-200">
          <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center">
            <Swords size={20} className="mr-2" /> Modelos de Emergencia de Oren Gross
          </h3>
          <p className="text-sm text-slate-600 mb-4">¿Cómo deben las democracias manejar las crisis?</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div 
              onClick={() => setSelectedModel('business')}
              className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${selectedModel === 'business' ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400'}`}
            >
              <h4 className="font-bold text-blue-900">Business as Usual (Normalidad)</h4>
              <p className="text-xs mt-2 text-slate-600">Las leyes ordinarias aplican incluso en crisis. Sin poderes especiales.</p>
            </div>
            <div 
              onClick={() => setSelectedModel('accommodation')}
              className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${selectedModel === 'accommodation' ? 'border-red-500 bg-red-50' : 'border-slate-300 hover:border-slate-400'}`}
            >
              <h4 className="font-bold text-red-900">Accommodation (Acomodamiento)</h4>
              <p className="text-xs mt-2 text-slate-600">Se permiten poderes de emergencia especiales y regulados (modelo formal de México).</p>
            </div>
          </div>
          {selectedModel === 'accommodation' && (
            <div className="mt-4 text-xs bg-red-100 text-red-800 p-2 rounded">
              <strong>Nota:</strong> México sigue esto formalmente, pero Torres-Checa argumenta que ha derivado hacia una zona <em>De Facto</em> no regulada.
            </div>
          )}
        </div>
      </PopUpElement>

      {/* Historical Slider */}
      <PopUpElement delay={400}>
        <div className="bg-amber-50 p-6 rounded-xl shadow-md border border-amber-200">
          <h3 className="text-lg font-bold text-amber-900 mb-2">Contexto Histórico (1821-2024)</h3>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderVal} 
            onChange={(e) => setSliderVal(parseInt(e.target.value))}
            className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-red-700"
          />
          <div className="mt-4 p-4 bg-white rounded-lg border border-amber-100 min-h-[100px] flex items-center">
            {sliderVal < 33 && (
              <div className="animate-fade-in">
                <span className="font-bold text-amber-800 block text-lg">Constitución de 1857</span>
                <p className="text-sm">Prohibía la participación militar en tiempos de paz. "El ejército a los cuarteles".</p>
              </div>
            )}
            {sliderVal >= 33 && sliderVal < 66 && (
              <div className="animate-fade-in">
                <span className="font-bold text-amber-800 block text-lg">Sentencia SCJN 1996</span>
                <p className="text-sm">Acción de Inconstitucionalidad 1/96: La Corte Suprema permite la participación militar en seguridad pública <em>sin</em> un estado de excepción formal.</p>
              </div>
            )}
            {sliderVal >= 66 && (
              <div className="animate-fade-in">
                <span className="font-bold text-amber-800 block text-lg">2006 - Presente</span>
                <p className="text-sm">La militarización se normaliza. Calderón inicia la "Guerra", Peña Nieto continúa, AMLO la solidifica (Guardia Nacional).</p>
              </div>
            )}
          </div>
        </div>
      </PopUpElement>
    </div>
  );
};

const Results = () => {
  return (
    <div className="space-y-6">
      <PopUpElement>
        <h2 className="text-3xl font-bold text-red-900 serif border-b-2 border-red-900/20 pb-2">
          Resultados: El Costo del Caos
        </h2>
      </PopUpElement>

      {/* Accordion Timeline */}
      <PopUpElement delay={200}>
         <div className="space-y-2">
           <h3 className="font-bold text-slate-700">Línea de Tiempo de la Militarización</h3>
           {TIMELINE_EVENTS.map((event, idx) => (
             <details key={idx} className="group bg-white p-3 rounded-lg shadow-sm border border-slate-200 open:ring-2 open:ring-red-100 cursor-pointer">
               <summary className="font-bold text-slate-800 flex items-center justify-between list-none">
                 <span className="flex items-center gap-2"><span className="text-red-700">{event.year}</span> - {event.title}</span>
                 <span className="text-slate-400 group-open:rotate-180 transition-transform"><ChevronRight size={16} /></span>
               </summary>
               <div className="mt-2 text-sm text-slate-600 pl-4 border-l-2 border-red-200">
                 {event.desc}
                 <div className="mt-2 text-red-900">{event.icon}</div>
               </div>
             </details>
           ))}
         </div>
      </PopUpElement>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Homicide Chart */}
        <PopUpElement delay={400} className="bg-white p-4 rounded-xl shadow-md border border-slate-200">
          <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Homicidios vs Quejas de DDHH</h4>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={HOMICIDE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" tick={{fontSize: 10}} />
                <YAxis yAxisId="left" tick={{fontSize: 10}} stroke="#dc2626" />
                <YAxis yAxisId="right" orientation="right" tick={{fontSize: 10}} stroke="#1e293b" />
                <Tooltip labelStyle={{color: 'black'}} contentStyle={{fontSize: '12px'}} />
                <Legend iconSize={8} wrapperStyle={{fontSize: '10px'}}/>
                <Line yAxisId="left" type="monotone" dataKey="rate" stroke="#dc2626" name="Homicidios/100k" strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="complaints" stroke="#1e293b" name="Quejas CNDH" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Correlación: A mayor despliegue, mayor violencia y quejas.</p>
        </PopUpElement>

        {/* Lethality Index */}
        <PopUpElement delay={500} className="bg-white p-4 rounded-xl shadow-md border border-slate-200">
          <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Índice de Letalidad (Muertos/Heridos)</h4>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LETHALITY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={60} tick={{fontSize: 11}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{fontSize: '12px', color: 'black'}} />
                <Bar dataKey="civiliansKilledPerWounded" name="Muertos por Herido" radius={[0, 4, 4, 0]}>
                  {LETHALITY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 1 ? '#7f1d1d' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 p-2 bg-slate-50 rounded">
            <strong>Ratio Ideal:</strong> &lt; 1 muerto por herido.
            <br/>
            <strong>Realidad Militar:</strong> 7.9 muertos. Indica lógica de "tirar a matar" (Guerra) vs "someter" (Policía).
          </div>
        </PopUpElement>
      </div>
    </div>
  );
};

const Discussion = () => {
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const quizOptions = [
    { id: 0, text: "Entrenamiento de Combate (Lógica de Guerra)", correct: true },
    { id: 1, text: "Falta de Equipamiento", correct: false },
    { id: 2, text: "Alta Impunidad (99%)", correct: true },
    { id: 3, text: "Estructura de Mando Vertical", correct: true },
  ];

  const handleQuiz = (id: number) => {
    setQuizAnswer(id);
  };

  return (
    <div className="space-y-8">
       <PopUpElement>
        <h2 className="text-3xl font-bold text-red-900 serif border-b-2 border-red-900/20 pb-2">
          Discusión: ¿Por qué la Violencia?
        </h2>
      </PopUpElement>

      <PopUpElement delay={200}>
        <div className="bg-white rounded-xl shadow-lg border-2 border-slate-100 overflow-hidden">
          <div className="bg-slate-800 text-white p-4">
            <h3 className="font-bold flex items-center gap-2">
              <Info /> Quiz: ¿Por qué los militares violan más DDHH?
            </h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {quizOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleQuiz(opt.id)}
                className={`p-4 rounded-lg text-left transition-all border-2 ${
                  quizAnswer === opt.id 
                    ? opt.correct 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-red-500 bg-red-50'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="font-semibold text-slate-700">{opt.text}</span>
                {quizAnswer === opt.id && (
                  <p className="text-xs mt-2 font-normal">
                    {opt.correct 
                      ? "¡Correcto! Este es un factor estructural citado por Torres-Checa." 
                      : "Incorrecto. El equipamiento no es la causa principal citada."}
                  </p>
                )}
              </button>
            ))}
          </div>
          {quizAnswer !== null && (
            <div className="p-4 bg-amber-50 border-t border-amber-100 text-sm text-amber-900">
              <strong>Análisis:</strong> El entrenamiento militar se enfoca en eliminar al enemigo (letalidad), obedecer órdenes sin cuestionar (verticalidad), y raramente son juzgados en tribunales civiles (impunidad).
            </div>
          )}
        </div>
      </PopUpElement>

      <PopUpElement delay={400}>
        <h3 className="text-xl font-bold text-slate-800 mb-4">Mapa de Calor de Riesgos: Comparación Regional</h3>
        <div className="grid grid-cols-3 gap-1 text-center text-white text-xs font-bold">
          <div className="bg-slate-300 p-2 text-slate-600">Métrica</div>
          <div className="bg-slate-600 p-2">Policía</div>
          <div className="bg-red-900 p-2">Ejército</div>

          <div className="bg-slate-200 p-2 text-slate-600 flex items-center justify-center">Letalidad</div>
          <div className="bg-green-500 p-2 flex items-center justify-center">Med</div>
          <div className="bg-red-600 p-2 flex items-center justify-center animate-pulse">Extrema</div>

          <div className="bg-slate-200 p-2 text-slate-600 flex items-center justify-center">Transparencia</div>
          <div className="bg-yellow-500 p-2 flex items-center justify-center">Baja</div>
          <div className="bg-black p-2 flex items-center justify-center">Nula</div>

          <div className="bg-slate-200 p-2 text-slate-600 flex items-center justify-center">Rendición de Cuentas</div>
          <div className="bg-yellow-500 p-2 flex items-center justify-center">Baja</div>
          <div className="bg-black p-2 flex items-center justify-center">Impunidad</div>
        </div>
        <p className="text-xs text-slate-500 mt-2">Riesgos comparables observados en Brasil y El Salvador.</p>
      </PopUpElement>
    </div>
  );
};

const Conclusion = () => {
  const [scenarioResult, setScenarioResult] = useState<'military' | 'police' | null>(null);

  return (
    <div className="space-y-6">
      <PopUpElement>
        <h2 className="text-3xl font-bold text-red-900 serif border-b-2 border-red-900/20 pb-2">
          Conclusiones y Simulación
        </h2>
      </PopUpElement>

      <PopUpElement delay={200}>
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-inner">
          <h3 className="text-xl font-bold text-slate-800 mb-4 text-center">Simulador de Políticas: Elige el Camino</h3>
          <p className="text-center text-slate-600 mb-6 text-sm">Eres el responsable político en una crisis. ¿Cómo respondes?</p>
          
          <div className="flex flex-col md:flex-row gap-4">
            <button 
              onClick={() => setScenarioResult('military')}
              className="flex-1 bg-red-800 text-white p-6 rounded-lg shadow-lg hover:bg-red-900 transition-transform active:scale-95 group"
            >
              <ShieldAlert size={32} className="mx-auto mb-2 group-hover:animate-bounce" />
              <div className="font-bold text-lg">Desplegar Ejército</div>
              <div className="text-xs opacity-70 mt-1">Respuesta rápida, alto poder de fuego</div>
            </button>
            <button 
              onClick={() => setScenarioResult('police')}
              className="flex-1 bg-blue-700 text-white p-6 rounded-lg shadow-lg hover:bg-blue-800 transition-transform active:scale-95 group"
            >
              <Scale size={32} className="mx-auto mb-2 group-hover:animate-bounce" />
              <div className="font-bold text-lg">Fortalecer Policía</div>
              <div className="text-xs opacity-70 mt-1">Más lento, mando civil, estado de derecho</div>
            </button>
          </div>

          {scenarioResult && (
            <div className="mt-6 p-4 rounded-lg bg-white border-2 border-slate-200 animate-fade-in shadow-xl transform rotate-1">
              <h4 className="font-bold text-lg mb-2">
                {scenarioResult === 'military' ? 'Resultado: Estado de Excepción De Facto' : 'Resultado: Fortalecimiento Democrático'}
              </h4>
              <p className="text-sm text-slate-700">
                {scenarioResult === 'military' 
                  ? "La violencia se dispara. Las quejas de derechos humanos aumentan diez veces. La excepción se convierte en la regla. (Ver: México 2006-2024)"
                  : "Resultados iniciales más lentos. Sin embargo, las instituciones democráticas permanecen intactas y las tasas de letalidad disminuyen con el tiempo. (El camino difícil no tomado)."}
              </p>
            </div>
          )}
        </div>
      </PopUpElement>

      <PopUpElement delay={400}>
        <div className="bg-amber-100 p-4 rounded-lg border border-amber-300 text-amber-900 text-sm">
          <strong>Llamado a la Acción:</strong> El futuro es incierto. Con la reforma de 2024 al Artículo 129, la militarización es ahora constitucional. ¿Significa esto que el <em>Estado de Excepción</em> se ha normalizado por completo?
        </div>
      </PopUpElement>

      <div className="text-center pt-8">
         <a href="#" className="text-xs text-slate-400 hover:text-red-500 underline">Acceder al DOI / Dataset OJS (CSV)</a>
      </div>
    </div>
  );
};

// --- Layout Wrapper ---

const App = () => {
  const [currentPage, setCurrentPage] = useState<Chapter>('cover');

  const pages: Chapter[] = ['cover', 'intro', 'methodology', 'results', 'discussion', 'conclusion'];
  const currentIndex = pages.indexOf(currentPage);

  const nextPage = () => {
    if (currentIndex < pages.length - 1) setCurrentPage(pages[currentIndex + 1]);
  };

  const prevPage = () => {
    if (currentIndex > 0) setCurrentPage(pages[currentIndex - 1]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 perspective-1000">
      {/* The Book Container */}
      <div className="relative w-full max-w-4xl bg-[#fdfbf7] min-h-[85vh] md:aspect-[4/3] rounded-r-2xl rounded-l-md shadow-[20px_20px_60px_rgba(0,0,0,0.5),-5px_0_20px_rgba(0,0,0,0.1)_inset] border-r-8 border-b-8 border-slate-200 flex flex-col overflow-hidden">
        
        {/* Spine visual */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-300 to-[#fdfbf7] z-10 border-r border-slate-300 shadow-xl" />

        {/* Content Area */}
        <div className="flex-1 ml-8 p-6 md:p-12 overflow-y-auto relative z-0">
          <div className="max-w-3xl mx-auto h-full">
            {currentPage === 'cover' && <CoverPage onOpen={nextPage} />}
            {currentPage === 'intro' && <Introduction />}
            {currentPage === 'methodology' && <Methodology />}
            {currentPage === 'results' && <Results />}
            {currentPage === 'discussion' && <Discussion />}
            {currentPage === 'conclusion' && <Conclusion />}
          </div>
        </div>

        {/* Navigation Bar (Bottom of Page) */}
        {currentPage !== 'cover' && (
          <div className="bg-[#f4f1ea] p-4 flex justify-between items-center border-t border-slate-200 ml-8 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] relative z-20">
            <button 
              onClick={prevPage} 
              disabled={currentIndex === 0}
              className="flex items-center text-slate-600 hover:text-red-800 disabled:opacity-30 disabled:hover:text-slate-600 transition-colors font-serif italic"
            >
              <ChevronLeft /> Página Anterior
            </button>
            
            <span className="text-xs text-slate-400 font-serif uppercase tracking-widest">
              Página {currentIndex} de {pages.length - 1}
            </span>

            <button 
              onClick={nextPage} 
              disabled={currentIndex === pages.length - 1}
              className="flex items-center text-slate-600 hover:text-red-800 disabled:opacity-30 disabled:hover:text-slate-600 transition-colors font-serif italic"
            >
              Siguiente Página <ChevronRight />
            </button>
          </div>
        )}

        {/* Page Turn Effect Overlay (Simple decoration) */}
        <div className="pointer-events-none absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-black/5 to-transparent rounded-bl-full z-30" />
      </div>
    </div>
  );
};

export default App;