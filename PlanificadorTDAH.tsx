import React, { useEffect, useState } from "react";
import {
  Star,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Trophy,
  Sun,
  BookOpen,
  Gamepad2,
  Bath,
  BedDouble,
  Utensils,
  Calendar,
  Smile,
} from "lucide-react";

type TipoIcono = "general" | "cama" | "bano" | "estudio" | "juego" | "comida";

type Tarea = {
  id: number;
  texto: string;
  icono: TipoIcono;
  completada: boolean;
  color: string;
};

type TareasPorDia = Record<string, Tarea[]>;

const PlanificadorTDAH: React.FC = () => {
  // --- Estados ---
  const [puntos, setPuntos] = useState(0);
  const [nivel, setNivel] = useState(1);
  const [diaSeleccionado, setDiaSeleccionado] = useState("Lunes");
  const [mostrarConfetti, setMostrarConfetti] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  // Estado para nueva tarea
  const [nuevaTareaTexto, setNuevaTareaTexto] = useState("");
  const [nuevaTareaIcono, setNuevaTareaIcono] = useState<TipoIcono>("general");

  const diasSemana = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
  ];

  // Estructura inicial de tareas
  const [tareas, setTareas] = useState<TareasPorDia>({
    Lunes: [
      {
        id: 1,
        texto: "Hacer la cama",
        icono: "cama",
        completada: false,
        color: "bg-blue-100 border-blue-300",
      },
      {
        id: 2,
        texto: "Lavarse los dientes",
        icono: "bano",
        completada: false,
        color: "bg-teal-100 border-teal-300",
      },
      {
        id: 3,
        texto: "Hacer deberes (20 min)",
        icono: "estudio",
        completada: false,
        color: "bg-yellow-100 border-yellow-300",
      },
    ],
    Martes: [
      {
        id: 4,
        texto: "Hacer la cama",
        icono: "cama",
        completada: false,
        color: "bg-blue-100 border-blue-300",
      },
    ],
    Miércoles: [],
    Jueves: [],
    Viernes: [],
    Sábado: [],
    Domingo: [],
  });

  // --- Lógica ---
  useEffect(() => {
    if (puntos > 0 && puntos % 10 === 0) {
      setNivel(Math.floor(puntos / 10) + 1);
    }
  }, [puntos]);

  const activarConfetti = () => {
    setMostrarConfetti(true);
    setTimeout(() => setMostrarConfetti(false), 2000);
  };

  const playSound = (_tipo: string) => {
    // Sonidos opcionales en un entorno real
  };

  const obtenerColorPorIcono = (tipo: TipoIcono) => {
    switch (tipo) {
      case "cama":
        return "bg-blue-100 border-blue-300";
      case "bano":
        return "bg-teal-100 border-teal-300";
      case "estudio":
        return "bg-yellow-100 border-yellow-300";
      case "juego":
        return "bg-purple-100 border-purple-300";
      case "comida":
        return "bg-orange-100 border-orange-300";
      default:
        return "bg-pink-100 border-pink-300";
    }
  };

  const obtenerIcono = (tipo: TipoIcono) => {
    const props = { size: 28, className: "text-gray-700" };
    switch (tipo) {
      case "cama":
        return <BedDouble {...props} className="text-blue-600" />;
      case "bano":
        return <Bath {...props} className="text-teal-600" />;
      case "estudio":
        return <BookOpen {...props} className="text-yellow-600" />;
      case "juego":
        return <Gamepad2 {...props} className="text-purple-600" />;
      case "comida":
        return <Utensils {...props} className="text-orange-600" />;
      default:
        return <Star {...props} className="text-pink-500" />;
    }
  };

  const toggleTarea = (dia: string, id: number) => {
    const nuevasTareas: TareasPorDia = { ...tareas };
    const tareaIndex = nuevasTareas[dia].findIndex((t) => t.id === id);
    const tarea = nuevasTareas[dia][tareaIndex];

    if (!tarea.completada) {
      setPuntos((p) => p + 1);
      activarConfetti();
      playSound("success");
    } else {
      setPuntos((p) => Math.max(0, p - 1));
    }

    tarea.completada = !tarea.completada;
    setTareas(nuevasTareas);
  };

  const borrarTarea = (dia: string, id: number) => {
    const nuevasTareas: TareasPorDia = { ...tareas };
    nuevasTareas[dia] = nuevasTareas[dia].filter((t) => t.id !== id);
    setTareas(nuevasTareas);
  };

  const agregarTarea = () => {
    if (!nuevaTareaTexto.trim()) return;

    const nueva: Tarea = {
      id: Date.now(),
      texto: nuevaTareaTexto,
      icono: nuevaTareaIcono,
      completada: false,
      color: obtenerColorPorIcono(nuevaTareaIcono),
    };

    const nuevasTareas: TareasPorDia = { ...tareas };
    nuevasTareas[diaSeleccionado] = [...nuevasTareas[diaSeleccionado], nueva];

    setTareas(nuevasTareas);
    setNuevaTareaTexto("");
    setMostrarModal(false);
    playSound("pop");
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] font-sans selection:bg-purple-200 p-4 md:p-8">
      <style>{`
        @keyframes pop {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .animate-pop { animation: pop 0.3s ease-in-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin 2.5s linear infinite; }
      `}</style>

      <div className="max-w-4xl mx-auto mb-8 bg-white rounded-3xl shadow-xl p-6 flex flex-col md:flex-row justify-between items-center border-b-8 border-purple-400">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="bg-yellow-400 p-3 rounded-2xl animate-float shadow-lg">
            <Trophy size={40} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Mis Misiones</h1>
            <p className="text-gray-500 font-medium">
              ¡Vamos a conquistar el día!
            </p>
          </div>
        </div>

        <div className="flex gap-6 items-center">
          <div className="text-center">
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
              Nivel
            </span>
            <span className="text-3xl font-black text-purple-600">{nivel}</span>
          </div>
          <div className="text-center bg-yellow-50 px-6 py-2 rounded-2xl border-2 border-yellow-200">
            <span className="block text-xs font-bold text-yellow-600 uppercase tracking-wider">
              Estrellas
            </span>
            <div className="flex items-center gap-2 justify-center">
              <Star fill="#FBBF24" className="text-yellow-400" size={24} />
              <span className="text-3xl font-black text-gray-800">
                {puntos}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
          {diasSemana.map((dia) => (
            <button
              key={dia}
              onClick={() => setDiaSeleccionado(dia)}
              className={`
                px-4 py-3 rounded-2xl font-bold text-left transition-all duration-200 min-w-[100px] flex-shrink-0
                flex items-center justify-between group
                ${
                  diaSeleccionado === dia
                    ? "bg-purple-600 text-white shadow-lg scale-105 transform translate-x-1"
                    : "bg-white text-gray-500 hover:bg-purple-50"
                }
              `}
            >
              <span>{dia}</span>
              {diaSeleccionado === dia && (
                <Sun size={18} className="animate-spin-slow" />
              )}
            </button>
          ))}
        </div>

        <div className="md:col-span-3">
          <div className="bg-white rounded-3xl shadow-lg p-6 min-h-[500px] relative">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                <Calendar className="text-purple-400" />
                {diaSeleccionado}
              </h2>
              <button
                onClick={() => setMostrarModal(true)}
                className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-2xl shadow-lg transition-transform hover:scale-110 active:scale-95 flex items-center gap-2 font-bold"
              >
                <Plus size={24} />
                <span className="hidden sm:inline">Nueva Misión</span>
              </button>
            </div>

            <div className="space-y-4">
              {tareas[diaSeleccionado].length === 0 ? (
                <div className="text-center py-12 opacity-50 flex flex-col items-center">
                  <div className="bg-gray-100 p-6 rounded-full mb-4">
                    <Smile size={64} className="text-gray-400" />
                  </div>
                  <p className="text-xl font-medium text-gray-400">
                    ¡Día libre de misiones!
                  </p>
                  <p className="text-sm text-gray-400">Añade una para empezar</p>
                </div>
              ) : (
                tareas[diaSeleccionado].map((tarea) => (
                  <div
                    key={tarea.id}
                    className={`
                      group relative p-4 rounded-2xl border-b-4 transition-all duration-300 flex items-center gap-4
                      ${
                        tarea.completada
                          ? "bg-gray-100 border-gray-200 opacity-60"
                          : `${tarea.color} bg-white shadow-sm hover:shadow-md hover:translate-y-[-2px]`
                      }
                    `}
                  >
                    <button
                      onClick={() => toggleTarea(diaSeleccionado, tarea.id)}
                      className={`
                        w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                        ${
                          tarea.completada
                            ? "bg-green-500 scale-90"
                            : "bg-white border-2 border-gray-200 hover:border-green-400"
                        }
                      `}
                    >
                      {tarea.completada ? (
                        <CheckCircle2 size={32} className="text-white animate-pop" />
                      ) : (
                        <Circle size={32} className="text-gray-300" />
                      )}
                    </button>

                    <div className="flex-1 flex items-center gap-4">
                      <div
                        className={`p-2 rounded-xl bg-white/50 backdrop-blur-sm ${
                          tarea.completada ? "grayscale" : ""
                        }`}
                      >
                        {obtenerIcono(tarea.icono)}
                      </div>
                      <span
                        className={`text-xl font-bold text-gray-700 ${
                          tarea.completada
                            ? "line-through text-gray-400"
                            : ""
                        }`}
                      >
                        {tarea.texto}
                      </span>
                    </div>

                    <button
                      onClick={() => borrarTarea(diaSeleccionado, tarea.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-opacity"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {mostrarConfetti && (
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-3xl z-10">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl animate-pop">
                  🎉 ⭐ 🎉
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md animate-pop">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Nueva Misión
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-500 mb-2 uppercase">
                Nombre de la misión
              </label>
              <input
                type="text"
                value={nuevaTareaTexto}
                onChange={(e) => setNuevaTareaTexto(e.target.value)}
                placeholder="Ej: Recoger mis juguetes"
                className="w-full text-xl p-4 bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                autoFocus
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-500 mb-2 uppercase">
                Elige un tipo
              </label>
              <div className="flex justify-between gap-2 overflow-x-auto pb-2">
                {(
                  [
                    "general",
                    "cama",
                    "bano",
                    "estudio",
                    "juego",
                    "comida",
                  ] as TipoIcono[]
                ).map((tipo) => (
                  <button
                    key={tipo}
                    onClick={() => setNuevaTareaIcono(tipo)}
                    className={`
                      p-3 rounded-xl transition-all
                      ${
                        nuevaTareaIcono === tipo
                          ? "bg-purple-100 ring-2 ring-purple-500 scale-110"
                          : "bg-gray-50 hover:bg-gray-100"
                      }
                    `}
                  >
                    {obtenerIcono(tipo)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setMostrarModal(false)}
                className="flex-1 py-4 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={agregarTarea}
                className="flex-1 py-4 rounded-xl font-bold bg-purple-600 text-white shadow-lg hover:bg-purple-700 hover:shadow-xl transition-all transform active:scale-95"
              >
                ¡Añadir!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanificadorTDAH;
