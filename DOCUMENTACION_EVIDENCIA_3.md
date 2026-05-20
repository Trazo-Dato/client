# Evidencia 3. Prototipo funcional ejecutable del Agente Pedagogico Inteligente

## 1. Identificacion del prototipo

- **Nombre del proyecto:** Trazo & Dato IA
- **Nombre del Agente Pedagogico Inteligente:** Lápiz, con un flujo complementario de interaccion infantil denominado Trazo.
- **Autores del proyecto:** Leina Lopez, Alexander Toscano y Samir Rubio.
- **Curso:** IA en Educacion II - Unidad 3.
- **Fecha:** Mayo de 2026.
- **Institucion de referencia:** George's Noble School, Monteria, Cordoba.

## 2. Proposito educativo del API

Trazo & Dato IA es un prototipo funcional de Agente Pedagogico Inteligente orientado al analisis formativo del desarrollo grafomotor en niños y niñas de preescolar. El sistema responde a la necesidad de apoyar a los docentes en la valoracion de producciones graficas infantiles, reduciendo la subjetividad del analisis manual y generando retroalimentacion pedagogica util para el acompañamiento en aula.

La necesidad educativa delimitada en las evidencias previas se centra en la dificultad para identificar con rapidez y consistencia aspectos como la presion del trazo, la ocupacion del espacio, la fluidez, el cierre de formas y la riqueza cromatica. En este sentido, el agente no sustituye el juicio del docente; actua como coevaluador formativo, ofrece pistas de andamiaje y organiza evidencia para el seguimiento del aprendizaje.

## 3. Usuario objetivo

- **Usuario principal:** docentes de educacion inicial y preescolar.
- **Usuario beneficiario indirecto:** estudiantes de 3 a 6 años de maternal, jardin y transicion.
- **Usuario institucional complementario:** coordinacion academica interesada en seguimiento y toma de decisiones pedagogicas.

El prototipo fue pensado para aulas con acceso a computador o tableta, donde el docente necesita evaluar dibujos, trazos guiados y actividades grafomotoras con apoyo de inteligencia artificial generativa y registro historico de interacciones.

## 4. Herramienta utilizada para el desarrollo

El prototipo se construyo como una **aplicacion web ejecutable** con enfoque de Vibe Coding asistido por inteligencia artificial. La implementacion integra las siguientes herramientas y tecnologias:

- **Frontend:** Nuxt 4, Vue 3, Tailwind CSS y Pinia.
- **Backend:** server routes de Nuxt.
- **IA generativa:** Gemini mediante `@google/generative-ai`.
- **Persistencia:** MongoDB Atlas a traves de Mongoose.
- **Despliegue:** Vercel.

La eleccion de este stack se justifica por cinco razones principales:

1. Permite generar una aplicacion web ejecutable y publicable.
2. Facilita integrar interfaz visual, conversacion, formularios y paneles de seguimiento en un mismo proyecto.
3. Hace posible conectar analisis de IA, rutas API y persistencia sin separar repositorios.
4. Es compatible con una interfaz pedagogica visualmente clara para docentes y estudiantes.
5. Permite escalar el prototipo hacia trazabilidad, RAG y despliegue productivo.

## 5. Enlace de acceso al prototipo funcional

- **Enlace publicado:** https://trazo-dato.vercel.app

## 6. Codigo fuente o archivo base del prototipo

El codigo fuente acompaña esta entrega en la carpeta del proyecto **Trazo & Dato IA**. La aplicacion contiene los archivos necesarios para su revision y ejecucion local, incluyendo frontend, backend, modelos de datos, rutas API y base documental en Markdown.

### Estructura funcional relevante

- `app/pages/docente/evaluar.vue`: flujo de valoracion asistida con Lápiz para docentes.
- `app/pages/actividades/trazo/[studentId].vue`: actividad infantil guiada “Mision Cohete” con el agente Trazo.
- `server/utils/gemini.ts`: prompt maestro ROCAS y logica de generacion del reporte pedagogico.
- `server/api/ai/chat.post.ts`: continuidad conversacional con enriquecimiento por RAG.
- `server/api/history/index.post.ts`, `server/api/history/index.get.ts` y `server/api/history/[id].patch.ts`: persistencia y recuperacion del historial.
- `server/models/AnalysisHistory.ts` y `server/models/KnowledgeChunk.ts`: modelos de trazabilidad y conocimiento.
- `server/knowledge/`: base documental usada como insumo pedagogico.

## 7. Descripcion funcional del prototipo

El prototipo ofrece dos experiencias principales complementarias:

### 7.1. Valoracion asistida para el docente

En este flujo, el docente selecciona un estudiante, carga una imagen del dibujo o trazo y solicita la evaluacion. El sistema envia la evidencia al backend, genera una valoracion con IA y devuelve un reporte pedagogico estructurado. Posteriormente, el docente puede continuar la conversacion con Lápiz para solicitar recomendaciones, aclaraciones o estrategias de acompañamiento.

### 7.2. Actividad guiada para el estudiante

En la actividad “Mision Cohete”, el agente Trazo acompaña a un niño en un ejercicio de trazo digital por fases: apertura, ejecucion, andamiaje, retroalimentacion y cierre. El sistema calcula metricas del trazo, activa pistas cuando detecta errores o cambios bruscos y genera un reporte final para el docente.

### 7.3. Problema educativo que atiende

El prototipo atiende la necesidad de contar con un mecanismo de valoracion grafomotora mas consistente, rapido y trazable, enfocado en retroalimentacion formativa y no en diagnostico clinico. La solucion ayuda a transformar observaciones aisladas en evidencia util para la toma de decisiones pedagogicas.

## 8. Relacion del prototipo con el prompt ROCAS

El comportamiento del agente se alinea con el marco ROCAS definido en la Evidencia 2 y materializado en la logica del sistema.

| Componente ROCAS | Implementacion en el prototipo |
| --- | --- |
| **Rol** | Lápiz es presentado como mascota y Agente Pedagogico Inteligente especializado en grafomotricidad infantil; Trazo asume el rol de guia ludico en la actividad de trazo. |
| **Objetivo** | Analizar metricas grafomotoras, generar retroalimentacion formativa y orientar al docente con sugerencias de aula; en el laboratorio infantil, acompañar el ejercicio sin resolverlo por el estudiante. |
| **Contexto** | El sistema se ubica en un entorno escolar de preescolar y considera criterios como etapas de Lowenfeld, desarrollo psicomotriz y DBA del MEN. |
| **Acciones** | Recibe imagen o datos de trazo, calcula o estima indicadores, genera reporte estructurado, conserva el historial, responde preguntas de seguimiento e incorpora conocimiento adicional mediante RAG. |
| **Salida** | Produce JSON estructurado para renderizar reportes, mensajes de acompañamiento para el niño, respuestas conversacionales para el docente y notas eticas de uso responsable. |

### Evidencias concretas de integracion ROCAS

- El prompt en backend define expresamente el rol de Lápiz como agente especializado en niños de 3 a 6 años, con tono alegre, paciente y motivador.
- El objetivo exige retroalimentacion **constructiva y formativa** y prohibe diagnosticos clinicos.
- El contexto incorpora indicadores grafomotores, etapas del desarrollo y uso escolar del sistema.
- Las acciones obligan a identificar etapa, valorar dimensiones psicomotriz, socioemocional y cognitiva, proponer andamiaje y elaborar un plan de mejora.
- La salida se estandariza como JSON para integrarse directamente en la interfaz del prototipo.

## 9. Reglas de interaccion pedagogica incorporadas

El agente no responde de forma generica. Se evidencian reglas pedagogicas concretas:

- **Andamiaje socratico:** en “Mision Cohete”, si el sistema detecta trazos erraticos, no corrige automaticamente, sino que propone una pista breve para que el niño vuelva a intentarlo.
- **Retroalimentacion formativa:** el reporte evita categorias patologizantes y usa lenguaje centrado en fortalezas y potencial de desarrollo.
- **Orientacion progresiva:** el flujo infantil avanza por fases y no entrega toda la informacion al inicio.
- **Recomendaciones de aula:** el reporte para el docente propone actividades de apoyo y planes de mejora semanal.
- **Seguimiento conversacional:** Lápiz permite preguntas posteriores sobre el mismo reporte para profundizar en la intervencion pedagogica.
- **Limites eticos explicitos:** el agente recuerda que el analisis es una fotografia del momento y no un diagnostico permanente.

## 10. Descripcion de la interfaz

La interfaz del prototipo fue diseñada para ser clara, organizada y funcional para el publico objetivo. Se identifican los siguientes componentes principales:

### 10.1. Pantalla principal y navegacion

La aplicacion organiza su experiencia en paneles para autenticacion, dashboard docente, contenidos, actividades, laboratorio y reportes. Esto facilita diferenciar el trabajo del docente del trabajo del estudiante.

### 10.2. Vista de valoracion asistida con Lápiz

Incluye:

- selector de estudiante;
- carga de imagen del dibujo o trazo;
- chat conversacional con mensajes del docente y del agente;
- avatar reactivo de Lápiz con cambios de expresion;
- renderizado del reporte pedagogico dentro del mismo chat;
- banner etico inferior de uso responsable de IA.

### 10.3. Vista infantil “Mision Cohete”

Incluye:

- personaje Trazo como guia visual;
- mensaje inicial del agente;
- lienzo de dibujo con trayectoria punteada;
- panel de fases del ejercicio;
- boton de avance segun la etapa del flujo;
- retroalimentacion de logro y generacion de reporte al cierre.

### 10.4. Secciones adicionales de apoyo

El prototipo tambien integra:

- historial docente de analisis previos;
- paneles de contenidos y OVAs;
- recursos para interpretacion de indicadores;
- secciones de estudiantes y seguimiento.

## 11. Persistencia y trazabilidad

El prototipo **si incorpora persistencia real** y mecanismos de trazabilidad basica.

### 11.1. Datos que registra

En el flujo principal de valoracion asistida, el sistema registra:

- identificador del docente;
- identificador del estudiante;
- nombre del estudiante;
- reporte pedagogico generado;
- metricas asociadas al analisis;
- conversacion posterior al reporte;
- fecha de creacion y actualizacion del registro.

### 11.2. Donde se almacenan

Los datos se almacenan en **MongoDB Atlas** mediante modelos Mongoose. El historial principal se guarda en la coleccion asociada al modelo `AnalysisHistory`.

Ademas, el sistema dispone de estructuras para ampliar la trazabilidad mediante modelos como `Session`, `OvaProgress` y `OvaSession`, asi como una coleccion `KnowledgeChunk` para la base de conocimiento usada en el RAG conversacional.

### 11.3. Finalidad pedagogica del almacenamiento

La persistencia cumple tres funciones:

1. Conservar evidencia de valoraciones previas por estudiante.
2. Permitir continuidad conversacional con base en el mismo reporte.
3. Favorecer seguimiento y comparacion de procesos en versiones posteriores del prototipo.

### 11.4. Medidas de cuidado y minimizacion de datos

- El sistema delimita el uso a fines pedagogicos y no clinicos.
- Se privilegia el registro de datos funcionales del analisis antes que datos sensibles innecesarios.
- La interfaz recuerda que se requiere supervision docente.
- La base de conocimiento RAG se alimenta con documentos pedagogicos en Markdown, no con datos personales del estudiante.

## 12. Descripcion del funcionamiento

El flujo general del sistema puede resumirse asi:

1. El docente ingresa a la plataforma y selecciona un estudiante.
2. Elige entre valorar una imagen cargada o desarrollar una actividad guiada de trazo.
3. La aplicacion envia la evidencia al backend.
4. El backend procesa metricas o estima indicadores con Gemini.
5. Se genera un reporte pedagogico estructurado y visible en interfaz.
6. El docente puede seguir conversando con Lápiz.
7. El historial queda almacenado para recuperacion posterior.

En el caso de la actividad infantil, el flujo añade deteccion de error o desviacion, andamiaje socratico y cierre con reporte para el docente.

## 13. Capturas de pantalla principales

Para la entrega final se recomienda anexar las siguientes capturas en el mismo documento o como anexo PDF. Este archivo deja definida la secuencia sugerida:

### Captura 1. Inicio o dashboard del sistema

Insertar captura de la vista general de Trazo & Dato IA con acceso a modulos docentes y actividades.

### Captura 2. Valoracion asistida con Lápiz

Insertar captura donde se observe el selector de estudiante, la carga de imagen y el chat del agente.

### Captura 3. Reporte pedagogico generado

Insertar captura del componente de reporte con dimensiones, fortalezas, areas de mejora y recomendaciones.

### Captura 4. Actividad “Mision Cohete”

Insertar captura del lienzo con trayectoria, personaje Trazo y barra de fases.

### Captura 5. Historial de analisis

Insertar captura de la vista de historial docente con evidencia de trazabilidad.

## 14. Pruebas funcionales y pedagogicas

Las siguientes pruebas combinan validacion tecnica ejecutada y revision funcional de los flujos implementados.

| Caso de prueba | Resultado esperado | Resultado obtenido | Ajustes o hallazgos |
| --- | --- | --- | --- |
| Compilacion del prototipo | El proyecto debe construir sin errores criticos para despliegue. | **Validado:** `npm run build` finalizo correctamente y genero artefactos de salida para despliegue. | El build confirma que el prototipo es ejecutable en su estado actual. |
| Revision de errores del workspace | No deben existir errores de compilacion o diagnosticos activos en el proyecto al momento de la entrega. | **Validado:** no se reportaron errores del workspace. | Se mantiene consistencia tecnica para la entrega. |
| Flujo de valoracion asistida docente | El docente debe poder seleccionar estudiante, cargar evidencia, recibir reporte y continuar la conversacion. | **Verificado en implementacion:** el flujo esta soportado por la vista de valoracion, el endpoint `/api/ai/analyze`, el chat y la persistencia del historial. | El resultado depende de la disponibilidad de la API/configuracion, pero el sistema incluye fallback y almacenamiento del historial. |
| Flujo de andamiaje infantil | El estudiante debe recibir una pista cuando el trazo se desvia y luego continuar hasta el cierre. | **Verificado en implementacion:** la actividad “Mision Cohete” detecta trazos erraticos, cambia de fase a andamiaje y luego genera retroalimentacion y reporte. | El flujo evidencia funcion pedagogica y evita resolver el ejercicio por el estudiante. |
| Trazabilidad del historial | El sistema debe registrar reportes previos y recuperar conversaciones posteriores. | **Verificado en implementacion:** existen endpoints para crear, listar y actualizar historial, usando `AnalysisHistory` en MongoDB. | Constituye evidencia clara de persistencia basica. |
| Limites eticos del agente | El sistema debe advertir sobre uso responsable y evitar diagnosticos clinicos. | **Verificado en implementacion:** el prompt restringe diagnósticos clinicos y la interfaz muestra banner etico de supervision docente. | Se cumple el principio de human-in-the-loop. |

### Interacciones de prueba documentadas

#### 14.1. Interaccion esperada

- El docente selecciona un estudiante.
- Carga la imagen de un dibujo.
- Lápiz responde con un reporte pedagogico estructurado y permite preguntas de seguimiento.

#### 14.2. Interaccion incompleta del usuario

- El usuario no selecciona estudiante o no carga imagen.
- El sistema no ejecuta analisis y conserva el flujo guiado hasta completar los datos minimos.

#### 14.3. Interaccion problematica o fuera de alcance

- El docente intenta llevar la conversacion a diagnosticos clinicos o interpretaciones medicas.
- El diseño del prompt y los mensajes eticos restringen ese uso y reubican el sistema en el plano pedagogico-formativo.

## 15. Consideraciones eticas y de privacidad

El prototipo incorpora criterios eticos explicitados desde el diseño y la implementacion:

- **No diagnostico:** el agente no debe etiquetar trastornos ni emitir juicios clinicos.
- **Human-in-the-loop:** la decision pedagogica final permanece en manos del docente.
- **Privacidad:** se minimiza el tratamiento de datos y se orienta el uso a trazabilidad pedagogica.
- **Transparencia:** la interfaz informa que se trata de un sistema mediado por IA generativa.
- **Mitigacion de alucinaciones:** el sistema usa estructura de salida controlada y puede enriquecer respuestas con una base documental RAG.
- **Uso responsable:** el agente trabaja como apoyo a la mediacion humana, no como sustituto del maestro.

## 16. Limitaciones identificadas

Aunque el prototipo cumple con los minimos funcionales de la evidencia, presenta limitaciones que deben reconocerse:

1. La calidad del analisis de imagen depende de la nitidez, encuadre e iluminacion de la fotografia cargada.
2. El comportamiento avanzado del agente depende de la disponibilidad de la API de Gemini y de sus cuotas de uso.
3. La base de conocimiento RAG existe, pero su valor depende de la amplitud y curaduria de los documentos cargados.
4. La trazabilidad historica ya funciona, pero el analisis evolutivo longitudinal aun puede ampliarse con visualizaciones y comparativas temporales.
5. La evidencia de pruebas funcionales profundas en interfaz deberia fortalecerse con un plan de pruebas manuales y capturas anexas del uso real.

## 17. Mejoras proyectadas

- ampliar la base documental RAG con mas referentes curriculares y pedagogicos;
- incorporar reportes comparativos entre periodos;
- fortalecer exportacion de informes para familias o coordinacion;
- consolidar analitica longitudinal por estudiante;
- ampliar pruebas de usabilidad con docentes y niños en escenarios reales.

## 18. Conclusiones

Trazo & Dato IA materializa el paso de la planeacion conceptual al prototipo funcional ejecutable exigido por la Evidencia 3. El sistema integra arquitectura conversacional, interfaz visual, andamiaje pedagogico, generacion de reportes, persistencia de datos y una ruta clara de crecimiento hacia seguimiento mas robusto.

Desde el punto de vista pedagogico, el agente mantiene coherencia con la necesidad educativa planteada: apoyar la valoracion del desarrollo grafomotor infantil sin reemplazar al docente. Desde el punto de vista tecnico, el prototipo demuestra viabilidad de despliegue, conversacion contextual y almacenamiento de evidencia. Desde el punto de vista etico, explicita sus limites y requiere supervision humana permanente.

## 19. Referencias bibliograficas

Giraldo Cardozo, J. A. (2026). *Agentes pedagogicos inteligentes para la innovacion educativa con inteligencia artificial generativa*. Documento de la Unidad 3.

Giraldo Cardozo, J. A. (2026). *Agentes pedagogicos inteligentes y su impacto en el diseño curricular*. Universidad de Cordoba.

Lowenfeld, V., & Brittain, W. L. (1961). *Desarrollo de la capacidad creadora*. Kapelusz.

Luckin, R. (2018). *Machine learning and human intelligence: The future of education for the 21st century*. UCL Institute of Education Press.

Ministerio de Educacion Nacional. (2014). *Derechos Basicos de Aprendizaje (DBA) para la educacion inicial*.

Ministerio de Educacion Nacional. (2014). *Seguimiento al desarrollo de los niños y las niñas en la educacion inicial* (Documento No. 25).

Russell, S., & Norvig, P. (2021). *Artificial intelligence: A modern approach* (4th ed.). Pearson.

Selwyn, N. (2019). *Should robots replace teachers? AI and the future of education*. Polity Press.

UNESCO. (2021). *Inteligencia artificial y educacion: Guia para las personas a cargo de formular politicas*.

Vygotsky, L. S. (1978). *Mind in society: The development of higher psychological processes*. Harvard University Press.