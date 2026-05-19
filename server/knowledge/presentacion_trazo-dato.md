# Presentación: Agente Pedagógico "Lápiz"

A continuación, se estructura el contenido para las diapositivas del proyecto. Este documento está optimizado para ser importado en herramientas como NotebookLM o convertidores de Markdown a Presentaciones (como Marp o Gamma).

---

## Diapositiva 1: Título del Agente Pedagógico Inteligente
- **Nombre del agente:** "Lápiz" - Asistente Pedagógico de Trazo & Dato.
- **Autor:** [Tu Nombre / Ricardo Toscano]
- **Curso:** IA en Educación II (Unidad 3)
- **Programa:** Maestría en [Nombre de tu Maestría]
- **Fecha:** Mayo 2026

---

## Diapositiva 2: Necesidad educativa atendida
- **Problema identificado:** Dificultad de los docentes para realizar una evaluación formativa, detallada e individualizada del desarrollo grafomotor (presión, fluidez, cromatismo, uso del espacio) en tiempo real debido a las altas ratios de alumnos por aula.
- **Población objetivo:** Docentes de educación preescolar e infantil.
- **Contexto de aplicación:** Entornos escolares y de aula (Dashboard de la plataforma Trazo & Dato), proporcionando retroalimentación rápida a partir de fotografías de las producciones de los estudiantes.

---

## Diapositiva 3: Propósito pedagógico del API (Agente Pedagógico Inteligente)
- **Competencia:** Fomentar el desarrollo grafomotor fino, la coordinación visomanual y la expresión creativa en etapas preesquemáticas.
- **Resultado de aprendizaje (Docente):** Capacidad para identificar áreas de mejora en el trazo y aplicar estrategias de andamiaje personalizadas basadas en evidencia.
- **Función pedagógica:** Actuar como co-evaluador formativo y consultor pedagógico (nunca clínico). Orienta al docente proponiendo actividades lúdicas.
- **Evidencia esperada:** Producciones gráficas infantiles evaluadas evolutivamente que demuestran mejoras en fluidez, presión y riqueza cromática a lo largo del tiempo.

---

## Diapositiva 4: Arquitectura conversacional (Prompt ROCAS)
- **Rol:** Eres "Lápiz", mascota robot y Agente Pedagógico Inteligente. Tienes un tono empático, formativo y alentador.
- **Objetivo:** Analizar métricas grafomotoras desde imágenes y conversar con el docente para sugerir estrategias de andamiaje.
- **Contexto:** Estás integrado en la plataforma Trazo & Dato. Las evaluaciones son estrictamente formativas, no debes emitir diagnósticos clínicos (ej. disgrafía).
- **Acciones:** Recibes datos/imágenes del trazo, generas una tabla de valoración estructurada, consultas una base de conocimiento (RAG) interna y mantienes el hilo conversacional.
- **Salida (Salida esperada):** Reporte JSON estructurado para el renderizado inicial y texto enriquecido amigable para el chat de seguimiento.

---

## Diapositiva 5: Diseño de interfaz y experiencia de usuario (UX/UI)
*(Se sugiere incluir aquí capturas de pantalla de la plataforma)*
- **Dashboard Docente:** Interfaz minimalista con colores pastel que no satura cognitivamente al maestro.
- **Componente de Valoración Asistida (`/docente/evaluar`):** Zona de carga ("Drag & Drop") para subir las fotos de los dibujos.
- **Avatar Interactivo (`LapizAvatar.vue`):** Un diseño en SVG reactivo que cambia de expresión (atento, explicando, importante) según el estado de la conversación para mayor empatía.
- **Chat Contextual (`LapizChat.vue`):** Chat estilo burbuja donde la primera respuesta inyecta un componente interactivo de tabla (`PedagogicalReport.vue`) y permite seguir preguntando en la misma ventana.

---

## Diapositiva 6: Demostración funcional del prototipo
- **Enlace al Agente:** [https://trazo-dato.vercel.app](https://trazo-dato.vercel.app)
- **Flujo de Interacción:**
  1. El docente selecciona un estudiante y sube una foto de su trazo.
  2. *Gemini Vision* extrae métricas y "Lápiz" emite el reporte pedagógico inicial.
  3. El docente usa el chat para hacer preguntas de seguimiento (ej. *"¿Cómo mejorar la presión débil?"*).
  4. Lápiz utiliza RAG (Retrieval-Augmented Generation) leyendo archivos `.md` de su base de conocimiento en MongoDB Atlas para dar una respuesta curada y específica (ej. *"Te sugiero dactilopintura"*).

---

## Diapositiva 7: Evaluación ética y riesgos
- **Privacidad:** Las imágenes procesadas no se utilizan para entrenar modelos públicos y se manejan con identificadores anónimos.
- **Diagnósticos y Sesgos:** El sistema está restringido por prompt a no emitir diagnósticos médicos o psicológicos.
- **Supervisión Docente (Human-in-the-loop):** El agente cuenta con un **Banner Ético Obligatorio** en la UI recordando que Lápiz es solo un asistente y la decisión final siempre recae en el criterio del maestro.
- **Alucinaciones y Dependencia:** Mitigado fuertemente mediante el sistema RAG, que ancla las respuestas de Lápiz a documentos pedagógicos oficiales validados (archivos Markdown administrables).

---

## Diapositiva 8: Conclusiones y mejoras proyectadas
- **Valor educativo:** El prototipo democratiza el análisis grafomotor profundo, ahorrando horas de evaluación manual al docente y estandarizando la calidad de las retroalimentaciones.
- **Limitaciones actuales:** Dependencia de la calidad de iluminación en las fotografías subidas y los límites de cuota (Rate Limits) de la API de LLM comercial.
- **Próximos ajustes:** 
  - Expansión de la base RAG con la totalidad del currículo del ministerio de educación.
  - Creación de gráficos evolutivos a lo largo de los meses.
  - Módulo de exportación de reportes en PDF para padres de familia.
