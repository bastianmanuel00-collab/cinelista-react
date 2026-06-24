
PARTE A

 Elemento de React  
¿Dónde lo usas en este problema?  
¿Por qué es el adecuado? 

Componente: aquí para estructurar o crear que digamos la interfaz en bloques independientes o solos como PeliculaCard, ListaPeliculas y FiltroClasificacion  Permite que podamos ocupar el código, facilita el mantenimiento y mantiene el archivo App.jsx bien organizado
 
JSX 
En los archivos .jsx para que definamos la estructura que veimos (HTML) de la cartelera. yb esto permite escribir código HTML directamente dentro de JavaScript, y bueno asi se hace facil la creación de interfaces dinámicas y seguras sin usar métodos malos que digamos.

Props

 Para importar o traspasar la información de las películas desde App.jsx hacia ListaPeliculas y luego de forma individual a cada PeliculaCard.  Es el camino correcto que digamos o oficial de React asi comunicamos los componentes de padres a hijos, permitiendo que un mismo diseño o interfaz muestre datos diferentes.

Estado (useState)

 En App.jsx para que guardemos la clasificación que seleccionamps  y el texto ingresado en la barra de búsqueda. | React necesita re-renderizar que digamos y la pantalla automáticamente cada vez que el usuario cambia un filtro o escribe una letra en el buscador.
 |
Renderizado de listas (.map + key)
 En ListaPeliculas.jsx para recorrer el array de películas y transformar cada objeto en un componente PeliculaCard  El método .map genera elementos JSX dinámicamente y la propiedad key usando el id ayuda a React a identificar qué elementos cambiaron .
Renderizado condicional
Para mostrar el mensaje No hay películas que coincidan y para añadir la etiqueta hoy o estilos difernes que digamos tambien eso Permite evaluar condiciones lógicas dentro del HTML jsx para mostrar o ocultar elementos según los datos del momento. |

Qué ventaja tiene dividir la cartelera en componentes en lugar de escribir todo en un solo archivo?
-
Dividir la cartelera en componentes modulares mejora arto la legibilidad del código y facilita encontrar errores asi de rapido. igual permite que el desarrollo sea escalable, y esto mejora muccho que múltiples desarrolladores trabajen en distintas partes de la interfaz simultáneamente sin pasar a llevar el trabajo del compañero

Qué diferencia hay entre props y estado en tu solución?
Da un ejemplo concreto de cada uno tomado de esta aplicación.
-
Las props son in cambiables que idgamos y se reciben desde un componente padre ejemplo como PeliculaCard recibe el titulo de la película y no lo cambia El estado por ende es local, se mejora y controlado por el propio componente para gestionar la interactividad mm ejemplo como el estado filtro en App.jsx cambia cuando el usuario hace clic en los botones de clasificación.