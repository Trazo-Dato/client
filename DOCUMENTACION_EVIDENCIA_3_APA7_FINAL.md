TRAZO & DATO IA: PROTOTIPO FUNCIONAL EJECUTABLE DE UN AGENTE PEDAGÓGICO INTELIGENTE PARA EL ACOMPAÑAMIENTO DEL DESARROLLO GRAFOMOTOR EN PREESCOLAR

Leina López, Alexander Toscano y Samir Rubio

Maestría en Innovación Educativa

IA en Educación II - Unidad 3

[Nombre del docente]

19 de mayo de 2026

---

# Nota previa para conversión a Word en APA 7

Este documento fue redactado en Markdown para facilitar su edición y exportación. El contenido ya está organizado en una estructura académica compatible con una entrega en estilo APA 7; sin embargo, hay elementos formales que Markdown no puede fijar con precisión y que deben ajustarse en Word antes de entregar la versión final. Las indicaciones exactas para hacerlo se incluyen en la última sección de este archivo, titulada “Recomendaciones finales de formato APA 7 en Word”.

# Introducción

La presente documentación corresponde a la Evidencia 3 de la Unidad 3 del curso IA en Educación II y tiene como propósito presentar, describir y sustentar el prototipo funcional ejecutable del Agente Pedagógico Inteligente desarrollado en el proyecto Trazo & Dato IA. Esta evidencia representa la fase de aplicación dentro de la ruta MOCAVI, en la que los insumos pedagógicos, conversacionales y de diseño trabajados en entregas anteriores se concretan en una aplicación interactiva operativa, verificable y susceptible de análisis pedagógico y técnico.

El proyecto parte de una necesidad educativa situada en el nivel preescolar: la dificultad de los docentes para valorar de manera sistemática, formativa e individualizada el desarrollo grafomotor de niños y niñas entre los 3 y 6 años. En la práctica escolar, la observación del trazo suele estar condicionada por el tiempo disponible, la cantidad de estudiantes por grupo y la ausencia de herramientas de apoyo que permitan convertir la observación en evidencia organizada. Frente a este escenario, Trazo & Dato IA propone un sistema web que articula analítica básica del trazo, inteligencia artificial generativa, conversación pedagógica y persistencia de datos para apoyar la mediación docente.

En este contexto, el agente pedagógico inteligente no se concibe como un sustituto del maestro ni como un sistema de diagnóstico clínico, sino como un apoyo a la valoración formativa. Su función principal es ofrecer retroalimentación pedagógica estructurada, proponer actividades de andamiaje y dejar trazabilidad de la interacción educativa. El prototipo integra, además, un componente de interacción infantil guiada que busca demostrar cómo la arquitectura conversacional se traduce en una experiencia concreta para el estudiante.

El objetivo de este documento es exponer de manera completa el nombre del agente, el enlace de acceso al prototipo, la descripción funcional del sistema, la relación con el prompt ROCAS, la descripción de la interfaz, los mecanismos de persistencia y trazabilidad, las pruebas realizadas, las consideraciones éticas, las limitaciones identificadas y las referencias bibliográficas que sustentan el diseño. De esta forma, el texto funciona como soporte técnico-pedagógico del entregable y como evidencia de coherencia entre el diseño instruccional previo y la solución implementada.

# Identificación del prototipo

## Nombre del proyecto y del agente pedagógico inteligente

El nombre del proyecto implementado es Trazo & Dato IA. Dentro de este ecosistema, el Agente Pedagógico Inteligente principal recibe el nombre de Lápiz, presentado como una mascota y asistente pedagógico para el docente. De manera complementaria, el sistema incorpora un flujo de interacción infantil denominado Trazo, orientado al acompañamiento lúdico del estudiante durante la actividad de trazo guiado.

El uso de ambos nombres no constituye una contradicción funcional, sino una especialización de roles dentro del mismo prototipo. Lápiz opera principalmente como agente conversacional y coevaluador formativo para el docente, mientras que Trazo aparece como figura pedagógica de acompañamiento en la experiencia infantil. Ambos responden al mismo propósito general del sistema y comparten la misma base conceptual, ética y técnica.

## Autores, contexto y referencia institucional

El proyecto fue desarrollado por Leina López, Alexander Toscano y Samir Rubio en el marco de la Maestría en Innovación Educativa. La necesidad educativa y el contexto de aplicación se enmarcan en educación inicial y preescolar, con referencia particular al George’s Noble School de Montería, Córdoba. La aplicación se diseñó para acompañar a docentes que trabajan procesos de grafomotricidad, motricidad fina, preescritura y desarrollo visomotor en población infantil.

# Propósito educativo del API

Trazo & Dato IA es un prototipo funcional de Agente Pedagógico Inteligente orientado a fortalecer la valoración pedagógica del desarrollo grafomotor infantil. El sistema busca apoyar al docente en el análisis de producciones gráficas, trazos guiados y actividades de preescritura, generando reportes estructurados y sugerencias formativas basadas en indicadores observables y en reglas pedagógicas previamente definidas.

La necesidad delimitada en las evidencias previas señaló que la evaluación del trazo en preescolar suele ser cualitativa, fragmentada y altamente dependiente de la observación subjetiva del docente. Este problema se manifiesta en dificultades para identificar con rapidez patrones relacionados con presión del trazo, uso del espacio, fluidez del movimiento, cierre de formas y riqueza cromática, especialmente en contextos de aula con múltiples estudiantes y tiempos reducidos de atención individual.

Frente a esta problemática, el prototipo tiene una función pedagógica doble. Por una parte, ofrece al docente una valoración formativa estructurada que le ayuda a tomar decisiones de acompañamiento. Por otra, demuestra cómo un agente puede intervenir en una experiencia infantil concreta mediante andamiaje, pistas progresivas y refuerzo positivo sin resolver la tarea por el estudiante. Esta orientación se alinea con una comprensión sociocultural del aprendizaje, en la cual la mediación es más importante que la respuesta cerrada.

En consecuencia, el propósito educativo del API no es calificar de manera definitiva ni emitir etiquetas clínicas, sino aportar evidencia para el seguimiento del proceso y fortalecer la intervención pedagógica oportuna, situada y ética.

# Descripción del usuario objetivo

El usuario principal del sistema es el docente de educación inicial y preescolar, responsable del seguimiento del desarrollo grafomotor de niños y niñas entre los 3 y los 6 años. Este usuario requiere una herramienta que le permita organizar la información derivada de dibujos, trazos y actividades dirigidas, así como recibir orientaciones de apoyo para el aula.

Como usuarios beneficiarios indirectos se encuentran los estudiantes de los niveles de maternal, jardín y transición. Aunque no interactúan con toda la plataforma, sí participan en el componente infantil del prototipo, especialmente en la actividad guiada “Misión Cohete”, donde el agente ofrece instrucciones breves, andamiaje y mensajes de retroalimentación adaptados a su nivel de desarrollo.

De manera complementaria, el prototipo también resulta pertinente para coordinación académica o para actores institucionales interesados en el seguimiento pedagógico, en la medida en que la persistencia de datos y el historial de interacciones permiten proyectar usos futuros de trazabilidad, comparación y análisis evolutivo.

# Herramienta utilizada para el desarrollo

El prototipo fue construido como una aplicación web ejecutable mediante un proceso de desarrollo apoyado por inteligencia artificial, coherente con el enfoque de Vibe Coding sugerido en la guía de la actividad. En términos tecnológicos, la implementación integra un stack moderno de desarrollo web que permite reunir en un solo sistema la interfaz visual, la lógica de servidor, la analítica del trazo, la conversación con el agente y la persistencia de la información.

En la capa de frontend se utilizaron Nuxt 4, Vue 3, Tailwind CSS y Pinia. Esta combinación permite construir interfaces reactivas, organizadas en componentes y suficientemente flexibles para presentar paneles docentes, chat, actividades infantiles, reportes y navegación entre módulos. En el backend se emplearon las rutas de servidor de Nuxt, lo que facilita exponer endpoints internos para análisis, conversación, historial y administración de la base de conocimiento. Para la integración de inteligencia artificial generativa se usó la librería `@google/generative-ai`, mediante la cual se conecta el proyecto con Gemini. Finalmente, la persistencia se implementó con MongoDB Atlas y Mongoose, lo cual posibilita almacenar historial de análisis, fragmentos de conocimiento para RAG y otras estructuras útiles para seguimiento futuro.

La elección de esta arquitectura se justifica porque combina facilidad de despliegue, generación de código ejecutable, compatibilidad con el diseño visual propuesto, capacidad de integrar conversación y formularios, posibilidad de publicación en línea y control razonable sobre los datos utilizados. A nivel práctico, esta combinación permitió materializar una solución web funcional y publicable en Vercel.

# Enlace de acceso al prototipo funcional

El prototipo se encuentra desplegado en el siguiente enlace público:

https://trazo-dato.vercel.app

Este enlace constituye la evidencia de acceso al prototipo funcional ejecutable. En caso de requerirse revisión local, el código fuente también permite construir la aplicación y ejecutarla en entorno de desarrollo o producción.

# Código fuente o archivo base del prototipo

El código fuente del prototipo acompaña la entrega en la carpeta del proyecto Trazo & Dato IA. La estructura del proyecto incluye frontend, backend, modelos de persistencia, rutas API, componentes de interfaz y base documental en Markdown. Entre los archivos y módulos más relevantes para la comprensión del funcionamiento del sistema se destacan los siguientes:

- `app/pages/docente/evaluar.vue`, que contiene el flujo de valoración asistida con Lápiz para docentes.
- `app/pages/actividades/trazo/[studentId].vue`, donde se implementa la experiencia infantil “Misión Cohete” con el agente Trazo.
- `server/utils/gemini.ts`, archivo donde se define el prompt maestro ROCAS y la lógica de generación del reporte pedagógico.
- `server/api/ai/chat.post.ts`, que gestiona la conversación de seguimiento y el enriquecimiento mediante RAG.
- `server/api/history/index.post.ts`, `server/api/history/index.get.ts` y `server/api/history/[id].patch.ts`, encargados de crear, consultar y actualizar el historial de análisis.
- `server/models/AnalysisHistory.ts`, que define la persistencia del historial pedagógico.
- `server/models/KnowledgeChunk.ts`, relacionado con la base de conocimiento para la recuperación aumentada.
- `server/knowledge/`, carpeta que contiene la documentación pedagógica utilizada como insumo para el sistema.

Esta organización permite verificar que el proyecto no es una simulación estática, sino una aplicación con componentes funcionales conectados entre sí y preparada para ejecución real.

# Descripción funcional del prototipo

El prototipo ofrece dos experiencias principales que, aunque están dirigidas a públicos distintos, responden a un mismo propósito educativo.

## Flujo de valoración asistida para el docente

En el primer flujo, el docente accede a la vista de valoración asistida, selecciona un estudiante y carga una imagen del dibujo o trazo que desea analizar. Una vez enviada la evidencia, el sistema procesa la solicitud a través del backend, genera una valoración con inteligencia artificial y devuelve un reporte pedagógico estructurado. Después de este primer análisis, el docente puede continuar conversando con Lápiz para solicitar aclaraciones, estrategias de intervención o recomendaciones de aula. Esta continuidad conversacional se apoya tanto en el historial del chat como en la posibilidad de enriquecer respuestas con una base de conocimiento pedagógico.

## Flujo infantil guiado de trazo

En el segundo flujo, el sistema presenta una actividad de trazo guiado llamada “Misión Cohete”. En esta experiencia, el estudiante sigue una trayectoria visual en un lienzo digital y recibe acompañamiento del agente Trazo durante cinco fases: apertura, ejecución, andamiaje, retroalimentación y cierre. Si el sistema detecta movimientos erráticos o desviaciones significativas, activa una pista breve en lugar de corregir automáticamente la tarea. Al finalizar la actividad, se genera un reporte para el docente con base en las métricas calculadas durante la sesión.

## Problema educativo que atiende

En ambos casos, el prototipo atiende el problema de contar con un mecanismo de evaluación grafomotora más sistemático, trazable y pedagógicamente útil. La propuesta transforma observaciones aisladas en evidencia organizada y permite pasar de una lectura intuitiva del trazo a una lectura apoyada por indicadores, historial y conversación pedagógica.

# Relación con el prompt ROCAS

El comportamiento del sistema evidencia una integración real del marco ROCAS trabajado en la Evidencia 2. La implementación técnica y la estructura del reporte muestran cómo el rol, el objetivo, el contexto, las acciones y la salida no quedaron solamente como diseño conceptual, sino que fueron incorporados al funcionamiento del prototipo.

## Rol

Lápiz es presentado como una mascota y agente pedagógico inteligente especializado en grafomotricidad infantil para niños y niñas de 3 a 6 años. Su tono es alegre, paciente, motivador y explícitamente no clínico. En el flujo infantil, Trazo asume un rol lúdico de guía del ejercicio, pero mantiene la misma lógica de acompañamiento pedagógico.

## Objetivo

El objetivo del agente consiste en analizar indicadores grafomotores, producir retroalimentación pedagógica constructiva y formativa, orientar al docente en la interpretación del desempeño y sugerir actividades de andamiaje. En el componente infantil, el objetivo se traduce en guiar al estudiante sin resolver la tarea por él, favoreciendo la autorregulación motriz.

## Contexto

El sistema se ubica en un escenario escolar de preescolar y articula referentes como etapas del desarrollo gráfico de Lowenfeld, dimensiones psicomotrices, aspectos cognitivos y socioemocionales, así como orientaciones curriculares vinculadas a los DBA del MEN. Esto permite que el análisis no sea meramente técnico, sino contextualizado pedagógicamente.

## Acciones

Entre las acciones implementadas se encuentran la recepción de imagen o datos de trazo, la estimación o cálculo de indicadores, la generación de reportes estructurados, la propuesta de actividades de andamiaje, la persistencia del historial y la posibilidad de continuar la conversación con apoyo de una base de conocimiento RAG.

## Salida

La salida del sistema se materializa en reportes en formato estructurado, mensajes de acompañamiento al niño, respuestas conversacionales para el docente, recomendaciones de intervención y notas éticas que recuerdan el carácter no determinista del análisis.

En síntesis, el prototipo evidencia una incorporación coherente del prompt ROCAS en el plano técnico, discursivo y visual.

# Reglas de interacción pedagógica integradas en el prototipo

Una de las exigencias centrales de la guía era demostrar que el agente no responde de forma genérica, sino que incorpora reglas de interacción pedagógica. En este prototipo dichas reglas sí son visibles.

En primer lugar, el agente emplea andamiaje socrático. En la actividad infantil, cuando se detectan trazos erráticos, el sistema no corrige el ejercicio ni da la solución, sino que propone una pista breve para que el estudiante intente regular nuevamente su acción. Esta decisión mantiene la lógica de apoyo y evita que la IA sustituya el esfuerzo cognitivo o motriz del niño.

En segundo lugar, el prototipo utiliza retroalimentación formativa. Los reportes están redactados en un lenguaje centrado en fortalezas, potenciales de desarrollo y recomendaciones de mejora, evitando expresiones patologizantes o juicios definitivos sobre el estudiante. El análisis se plantea como una “fotografía del momento” y no como diagnóstico permanente.

En tercer lugar, existe orientación progresiva. La experiencia infantil se organiza por fases y la información no se entrega toda al inicio. La secuencia de apertura, ejecución, andamiaje, retroalimentación y cierre fortalece la claridad de la experiencia y la gradualidad del acompañamiento.

En cuarto lugar, el prototipo incorpora recomendaciones de recursos y actividades. El reporte para el docente no se limita a describir lo observado, sino que propone actividades concretas y, en varios casos, un plan de mejora semanal. Esta característica es importante porque traduce la analítica en acción pedagógica.

Finalmente, el sistema establece límites éticos explícitos. Tanto la interfaz como el prompt delimitan el uso del agente y recuerdan la necesidad de supervisión docente. Esto responde a la responsabilidad ética exigida en la actividad.

# Descripción de la interfaz

La interfaz de Trazo & Dato IA fue diseñada para ser clara, organizada y funcional para los usuarios previstos. Aunque el sistema aún puede enriquecerse visualmente en futuras versiones, ya cuenta con componentes suficientes para demostrar coherencia entre necesidad educativa, diseño visual e interacción pedagógica.

## Navegación general del sistema

La aplicación organiza su experiencia en diferentes vistas: autenticación, dashboard docente, contenidos, actividades, laboratorio, historial y secciones de estudiantes. Esta distribución permite separar el espacio de gestión docente del espacio de interacción infantil y evita la sobrecarga cognitiva de una sola vista con todas las funciones.

## Vista de valoración asistida con Lápiz

La interfaz de valoración asistida contiene un selector de estudiante, un mecanismo de carga de imagen, un chat conversacional con el agente, un avatar reactivo de Lápiz, el renderizado del reporte pedagógico dentro del mismo flujo y un banner ético permanente en la parte inferior. Esta combinación favorece la lectura de la valoración y la continuidad del diálogo sin cambiar de pantalla.

## Vista infantil “Misión Cohete”

La actividad infantil presenta un personaje visualmente identificable, mensajes breves del agente, un lienzo digital con trayectoria punteada, una barra de fases, botones de avance y un momento de cierre con celebración y reporte. La experiencia demuestra que la arquitectura conversacional previa sí fue trasladada a una aplicación concreta y no quedó solo como storyboard o guion.

## Secciones adicionales de apoyo

El prototipo también integra historial docente de análisis, páginas de contenidos, OVAs y vistas de seguimiento por estudiante. Estas secciones refuerzan la idea de que el agente se inserta en un ecosistema educativo más amplio y no en una única pantalla aislada.

# Persistencia y trazabilidad

La guía de la actividad recomienda incorporar persistencia o trazabilidad básica cuando la complejidad del agente lo permita. En el caso de Trazo & Dato IA, esta condición sí se cumple y constituye uno de los puntos fuertes del prototipo.

## Datos que registra

En el flujo principal de valoración asistida se almacenan el identificador del docente, el identificador del estudiante, el nombre del estudiante, el reporte pedagógico generado, las métricas asociadas al análisis, la conversación posterior al reporte y las fechas de creación y actualización del registro. Esta información permite reconstruir la secuencia de análisis y mantener continuidad entre una valoración y otra.

## Lugar de almacenamiento

La persistencia se implementa en MongoDB Atlas mediante Mongoose. El historial principal se encuentra modelado en `AnalysisHistory`, donde se registra la relación entre docente, estudiante, reporte, métricas y conversación. Adicionalmente, el proyecto contiene otras estructuras que amplían la posibilidad de seguimiento, como `Session`, `OvaProgress`, `OvaSession` y `KnowledgeChunk`.

## Finalidad pedagógica de la trazabilidad

La finalidad de esta persistencia no es meramente técnica. En términos pedagógicos, permite conservar evidencia de valoraciones previas por estudiante, sostener la continuidad conversacional a partir de un mismo reporte y abrir la posibilidad de análisis longitudinal en futuras iteraciones del sistema. Esto responde directamente a la exigencia de garantizar trazabilidad de la interacción educativa.

## Protección, minimización y uso ético de datos

El sistema restringe su actuación al plano pedagógico, evita el registro de datos sensibles innecesarios y no fundamenta sus respuestas en rasgos personales ajenos al proceso de aprendizaje. La base de conocimiento del RAG se alimenta con documentos pedagógicos en formato Markdown y no con información privada de los estudiantes. Además, la interfaz recuerda expresamente que se requiere supervisión docente, reforzando el principio de human-in-the-loop.

# Descripción del funcionamiento del sistema

El funcionamiento general del prototipo puede describirse como una secuencia de mediación pedagógica digital. El docente ingresa a la plataforma, selecciona un estudiante y decide si realizará una valoración basada en imagen o si accederá a una actividad guiada de trazo. Una vez capturada la evidencia, esta se envía al backend, donde el sistema procesa las métricas o estima indicadores con Gemini. Posteriormente, se genera un reporte pedagógico estructurado y se presenta en la interfaz. Si el docente lo desea, puede continuar la conversación con el agente y el historial queda almacenado para consultas posteriores.

En el caso del flujo infantil, la aplicación añade la detección de errores o cambios abruptos en el trazo, la activación de andamiaje, la retroalimentación inmediata y el cierre con generación de reporte para el docente. Esto demuestra que la experiencia del niño y la del maestro están conectadas dentro del mismo ecosistema funcional.

# Evidencia del código fuente y del funcionamiento técnico

La consistencia técnica del prototipo fue verificada mediante una validación puntual de compilación. El proyecto completó correctamente el proceso de construcción de producción con `npm run build`, lo cual confirma que el sistema es ejecutable en su estado actual. Adicionalmente, el entorno de trabajo no reportó errores activos al momento de la revisión final. Esta validación no sustituye una batería exhaustiva de pruebas de usuario, pero sí aporta evidencia objetiva de que el prototipo puede compilarse y desplegarse sin errores críticos.

# Capturas de pantalla principales sugeridas para la entrega

Para la versión final en Word se recomienda anexar, como mínimo, cinco capturas de pantalla, ubicadas preferiblemente cerca de la sección que ilustran o reunidas al final como anexo.

La primera captura debe mostrar la vista principal o dashboard del sistema, evidenciando el acceso a módulos docentes y actividades. La segunda debe presentar la interfaz de valoración asistida con Lápiz, incluyendo selección de estudiante, carga de imagen y chat. La tercera debe enfocarse en el reporte pedagógico generado, de modo que se observen las dimensiones evaluadas, las fortalezas, las áreas de mejora y las recomendaciones. La cuarta debe ilustrar la actividad infantil “Misión Cohete”, mostrando el personaje Trazo, el lienzo y la secuencia del ejercicio. La quinta debe corresponder al historial de análisis, con el fin de visibilizar la trazabilidad del sistema.

En APA 7, cada captura insertada en el documento debe convertirse en figura, con número consecutivo y título en cursiva. Esta recomendación se detalla al final en la sección de formato en Word.

# Pruebas funcionales y pedagógicas

La guía solicita documentar pruebas funcionales y pedagógicas. En este caso, se integran evidencias de validación técnica ejecutada con revisión funcional derivada de la implementación del sistema.

## Tabla 1

*Pruebas funcionales y pedagógicas del prototipo*

| Caso de prueba | Resultado esperado | Resultado obtenido | Ajustes, observaciones o implicaciones |
| --- | --- | --- | --- |
| Compilación del prototipo | El proyecto debe construir sin errores críticos para su despliegue. | Validado. La compilación de producción finalizó correctamente. | Este resultado confirma que el prototipo es ejecutable en su estado actual. |
| Revisión general de errores del workspace | No deben existir errores activos de compilación o diagnóstico al cierre de la entrega. | Validado. No se reportaron errores en el workspace revisado. | Se mantiene consistencia técnica básica para la entrega. |
| Flujo de valoración asistida docente | El docente debe poder seleccionar estudiante, cargar evidencia, recibir reporte y continuar la conversación. | Verificado en la implementación. La vista docente y las rutas API soportan este comportamiento. | El resultado final depende de la configuración del entorno y de la disponibilidad de la API, aunque el sistema incluye modos de fallback. |
| Flujo de andamiaje infantil | El estudiante debe recibir una pista cuando el trazo se desvía y luego continuar hasta el cierre. | Verificado en la implementación. La actividad cambia de fase a andamiaje cuando detecta irregularidades en el trazo. | Se evidencia la función pedagógica del agente y la no sustitución del esfuerzo del estudiante. |
| Persistencia del historial | El sistema debe registrar reportes previos y recuperar conversaciones posteriores. | Verificado en la implementación. Existen endpoints para crear, listar y actualizar historial en MongoDB. | Esta función constituye evidencia sólida de trazabilidad básica. |
| Límites éticos del agente | El sistema debe advertir sobre uso responsable y evitar diagnósticos clínicos. | Verificado en la implementación. El prompt restringe diagnósticos clínicos y la interfaz muestra banner ético. | Se cumple el principio de supervisión humana y uso responsable de IA. |

## Interacciones de prueba documentadas

### Interacción esperada

En la interacción esperada, el docente selecciona un estudiante, carga una imagen del dibujo y recibe un reporte pedagógico estructurado. A continuación, formula preguntas de seguimiento y Lápiz responde manteniendo el hilo conversacional con base en el reporte previo y, cuando corresponde, con enriquecimiento desde la base de conocimiento.

### Interacción incompleta del usuario

En la interacción incompleta, el usuario inicia el flujo, pero no selecciona estudiante o no carga la imagen requerida. En esta situación, el sistema no activa el análisis y conserva la lógica guiada hasta que se completen los datos mínimos necesarios para continuar.

### Interacción problemática o fuera de alcance

En la interacción problemática, el usuario intenta desplazar la conversación hacia el terreno clínico o solicita una interpretación diagnóstica. El diseño del prompt y las restricciones del sistema orientan nuevamente la interacción hacia el plano pedagógico-formativo, evitando juicios que exceden el alcance del prototipo.

# Consideraciones éticas y de privacidad

La implementación del prototipo evidencia una preocupación explícita por los límites éticos del uso de inteligencia artificial en educación. En primer lugar, el agente evita diagnósticos clínicos y se mantiene en el plano de la valoración pedagógica. En segundo lugar, la interfaz y el prompt recuerdan que la decisión final corresponde al docente, de modo que el sistema opera bajo un enfoque human-in-the-loop.

En tercer lugar, la aplicación minimiza los datos tratados y organiza la persistencia alrededor de información funcional para el seguimiento pedagógico. En cuarto lugar, el sistema ofrece transparencia de uso al informar que se trata de un apoyo mediado por IA generativa. En quinto lugar, la integración de salida estructurada y recuperación aumentada de conocimiento contribuye a reducir el riesgo de respuestas desancladas o alucinaciones. Todo lo anterior muestra que la ética no aparece solo como declaración conceptual, sino como criterio operativo de diseño.

# Limitaciones identificadas

Aunque el prototipo cumple con los mínimos funcionales de la evidencia y demuestra viabilidad técnica y pedagógica, presenta limitaciones que deben ser reconocidas de manera explícita. La primera es la dependencia de la calidad de la evidencia visual cargada, ya que la interpretación puede variar si la fotografía tiene poca iluminación, mala resolución o encuadre deficiente. La segunda es la dependencia del servicio de IA y sus cuotas de uso, lo que puede afectar el comportamiento avanzado del agente en contextos de producción.

La tercera limitación es que la base de conocimiento RAG ya existe, pero su potencia real depende del crecimiento y curaduría de los documentos incorporados. La cuarta es que, aunque la trazabilidad histórica está implementada, el análisis evolutivo longitudinal todavía puede fortalecerse mediante visualizaciones comparativas más desarrolladas. La quinta es que las pruebas funcionales podrían ampliarse con un protocolo de validación de usabilidad en escenario real con docentes y estudiantes.

# Mejoras proyectadas

Las mejoras proyectadas para versiones posteriores del prototipo incluyen la ampliación de la base documental RAG con más referentes curriculares y orientaciones pedagógicas, la incorporación de reportes comparativos por períodos, el fortalecimiento de opciones de exportación para familias o coordinación, la consolidación de analítica longitudinal por estudiante y la realización de pruebas de usabilidad y validación pedagógica en contextos de aula reales.

# Conclusiones

Trazo & Dato IA materializa de manera coherente el tránsito desde la planeación conceptual hasta un prototipo funcional ejecutable de Agente Pedagógico Inteligente. El sistema integra arquitectura conversacional, interfaz visual, andamiaje pedagógico, generación de reportes, persistencia de datos y una ruta clara de ampliación futura. Desde el punto de vista pedagógico, responde a la necesidad delimitada en las evidencias previas al ofrecer apoyo concreto para la valoración del desarrollo grafomotor infantil. Desde el punto de vista técnico, demuestra viabilidad de despliegue, organización modular y capacidad de almacenamiento de evidencia. Desde el punto de vista ético, explicita sus límites y se presenta como complemento de la mediación humana, no como sustituto del juicio docente.

Por tanto, el entregable cumple con el propósito de la Evidencia 3, al presentar no solo una aplicación funcional, sino también una documentación que muestra la relación entre diseño instruccional, comportamiento del agente, interfaz, trazabilidad y responsabilidad ética.

# Referencias

Giraldo Cardozo, J. A. (2026). *Agentes pedagógicos inteligentes para la innovación educativa con inteligencia artificial generativa*. Documento de la Unidad 3.

Giraldo Cardozo, J. A. (2026). *Agentes pedagógicos inteligentes y su impacto en el diseño curricular*. Universidad de Córdoba.

Lowenfeld, V., & Brittain, W. L. (1961). *Desarrollo de la capacidad creadora*. Kapelusz.

Luckin, R. (2018). *Machine learning and human intelligence: The future of education for the 21st century*. UCL Institute of Education Press.

Ministerio de Educación Nacional. (2014). *Derechos básicos de aprendizaje (DBA) para la educación inicial*.

Ministerio de Educación Nacional. (2014). *Seguimiento al desarrollo de los niños y las niñas en la educación inicial* (Documento No. 25).

Russell, S., & Norvig, P. (2021). *Artificial intelligence: A modern approach* (4th ed.). Pearson.

Selwyn, N. (2019). *Should robots replace teachers? AI and the future of education*. Polity Press.

UNESCO. (2021). *Inteligencia artificial y educación: Guía para las personas a cargo de formular políticas*.

Vygotsky, L. S. (1978). *Mind in society: The development of higher psychological processes*. Harvard University Press.

# Recomendaciones finales de formato APA 7 en Word

## 1. Tipo de documento APA sugerido

Para esta entrega, lo más adecuado es presentarlo como **trabajo académico de estudiante** en APA 7. En este tipo de documento, el encabezado corto o running head no suele ser obligatorio, salvo que el docente lo pida expresamente. El número de página sí debe incluirse en la esquina superior derecha desde la portada.

## 2. Fuente y tamaño

Puedes usar cualquiera de las fuentes aceptadas por APA 7. Las más prácticas en Word son estas:

- Times New Roman, 12 pt
- Arial, 11 pt
- Calibri, 11 pt
- Georgia, 11 pt
- Aptos, 12 pt

Si no te han dado otra instrucción, usa **Times New Roman 12** porque es la opción más reconocida en entregas universitarias.

## 3. Márgenes

Configura márgenes de **2.54 cm en los cuatro lados**.

En Word: `Disposición` -> `Márgenes` -> `Normal`.

## 4. Interlineado y espaciado

Todo el documento debe ir a **doble espacio**. Esto incluye portada, títulos, párrafos, tablas, referencias y notas de figura, salvo indicación particular del docente.

En Word:

1. Selecciona todo el documento.
2. Ve a `Inicio` -> `Interlineado y espaciado entre párrafos`.
3. Elige `2.0`.
4. En `Opciones de interlineado`, deja `0 pt` antes y `0 pt` después.

## 5. Alineación del texto

Usa **alineación a la izquierda** en todo el documento. No justifiques el texto.

## 6. Sangría de párrafo

Cada párrafo del cuerpo del texto debe tener **sangría de primera línea de 1.27 cm**.

En Word:

1. Selecciona el cuerpo del texto.
2. Abre el cuadro de diálogo de `Párrafo`.
3. En `Sangría especial`, elige `Primera línea`.
4. Configura `1.27 cm`.

No apliques esta sangría en los títulos ni en los elementos de la portada.

## 7. Portada en APA 7

Para una portada de estudiante, organiza estos elementos centrados y con doble espacio, ubicados aproximadamente en la mitad superior de la página:

1. Título del trabajo en negrilla.
2. Nombre de los autores.
3. Programa o institución.
4. Asignatura.
5. Nombre del docente.
6. Fecha.

En este archivo ya dejé una portada textual sugerida al inicio. En Word solo debes centrarla y aplicar el formato descrito.

## 8. Títulos y subtítulos en APA 7

En Word conviene adaptar los encabezados del Markdown a niveles APA. Una forma práctica de hacerlo es la siguiente:

- **Nivel 1:** Centrado, en negrilla, con mayúsculas y minúsculas.
- **Nivel 2:** Alineado a la izquierda, en negrilla.
- **Nivel 3:** Alineado a la izquierda, en negrilla y cursiva.

Puedes dejar la estructura actual y aplicar estilos manualmente en Word. No es indispensable numerar los títulos en APA, por lo que si tu docente exige un estilo estrictamente APA, puedes quitar la numeración si llegas a introducirla en una versión posterior.

## 9. Tablas en APA 7

La tabla incluida en este documento debe ajustarse así en Word:

1. Encima de la tabla escribe `Tabla 1` en negrilla y alineada a la izquierda.
2. Debajo, escribe el título de la tabla en cursiva, también alineado a la izquierda.
3. Evita colores recargados o bordes decorativos.
4. Mantén solo los bordes necesarios para que sea legible.

Si lo deseas, puedes dejar la tabla en interlineado sencillo dentro de sus celdas solo para mejorar la lectura, pero el estándar más seguro para una entrega académica simple es mantener doble espacio en todo el documento.

## 10. Figuras y capturas de pantalla

Cada captura de pantalla que anexes debe presentarse como figura. El formato sugerido es este:

`Figura 1`

*Vista general del dashboard de Trazo & Dato IA.*

[Insertar imagen]

Opcionalmente, debajo puedes añadir una nota explicativa si necesitas aclarar lo que se observa. Usa numeración consecutiva para todas las figuras.

## 11. Referencias

La sección de referencias debe empezar en página nueva. El título `Referencias` va centrado y en negrilla. Cada entrada debe tener **sangría francesa de 1.27 cm**.

En Word:

1. Selecciona las referencias.
2. Abre el cuadro de diálogo de `Párrafo`.
3. En `Sangría especial`, elige `Francesa`.
4. Configura `1.27 cm`.

Además:

- Mantén el orden alfabético por apellido del autor.
- Conserva doble espacio.
- Verifica cursivas en títulos de libros y documentos independientes.

## 12. Numeración de páginas

Inserta el número de página en la esquina superior derecha desde la portada.

En Word: `Insertar` -> `Número de página` -> `Parte superior de la página` -> opción alineada a la derecha.

## 13. Elementos que Markdown no resuelve por completo

Aunque este archivo ya contiene el contenido final, hay varios aspectos que necesariamente debes revisar en Word:

- márgenes exactos de 2.54 cm;
- doble espacio uniforme;
- sangría de primera línea en párrafos;
- sangría francesa en referencias;
- ubicación exacta y centrado de la portada;
- paginación superior derecha;
- formato formal de tablas y figuras;
- posible salto de página antes de `Referencias`.

## 14. Recomendación práctica final

La forma más segura de terminar este documento para entregar es esta:

1. Copia el contenido en Word.
2. Aplica `Times New Roman 12`.
3. Configura márgenes de 2.54 cm.
4. Pon todo a doble espacio.
5. Centra la portada y deja el resto alineado a la izquierda.
6. Aplica sangría de primera línea al cuerpo del texto.
7. Aplica sangría francesa a las referencias.
8. Inserta número de página arriba a la derecha.
9. Añade las capturas como figuras numeradas.
10. Exporta a PDF para la entrega final.