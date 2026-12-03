# Especificación breve de lo que la webstory debe comunicar y cómo debe comportarse.

Para esta entrega la webstory debe comunicar la intención final que tenemos con ella: el viaje por las trayectorias musicales de Damon Albarn y los hermanos Gallagher desde 1995 desde las tres dimensiones que buscamos analizar, su vigencia musical, el impacto en la cultura popular y su presencia en los escenarios.

La idea es que el usuario pueda avanzar en esta historia a medida que lea la página, explorando estas aristas y recibiendo información que, de manera acumulativa, va subrayando cuál de nuestros protagonistas obtiene la delantera o ventaja en determinado aspecto. 

En términos de comportamiento, el sitio web pretende ofrecer una comparativa y caracterización de la carrera de Damon Albarn y los hermanos Gallagher. Más que centrarnos en números superficiales, busca entender también el motivo de estos resultados en sus respectivos proyectos musicales, qué circunstancias de esta rivalidad han permitido que sucedan tales cosas y de qué manera se han logrado infiltrar en el ideario colectivo y qué elementos han pasado desapercibidos. 

Es por ello que la webstory cuenta con una estructura narrativa lineal y simple, basada en el proceso de scrolling natural. Espera que sea fácil de digerir e instar a leer más. 

# Relación entre la hipótesis, los datos, las visualizaciones, los textos, el wireframe y la implementación web.

La hipótesis que establecimos para guiar nuestra historia se encuentra en gran medida sustentada por los datos. A medida que nos hemos adentrado en el análisis de la información recopilada, nos hemos dado cuenta que efectivamente Damon Albarn le lleva la delantera a los hermanos Gallagher en al menos dos de los tres frentes en los que los hicimos “competir”.

De esta forma, las visualizaciones que producimos con los datos sirven para respaldar esa idea, utilizando aquellas que mostraran de manera clara e ilustrativa las conclusiones a las que fuimos llegando a medida que íbamos trabajando en la historia.

Por eso el wireframe que buscamos implementar seguía la lógica de una estructura más bien lineal y continua, de lectura vertical, que fuera avanzando en la información para que el usuario fuera descubriendo lo que revelaban los datos casi de la misma manera en que los fuimos descubriendo nosotras al analizarlos. Esto se pudo implementar efectivamente en la web que generamos con AI Studio y modificamos para que se ajustara a nuestra idea original del proyecto.

# Registro de los principales encargos realizados a herramientas de IA o vibecoding, si fueron utilizadas.

Para la realización de esta entrega, trabajamos sobre los últimos cambios y encargos señalados en la entrega anterior. El uso de herramientas de IA fue únicamente para arreglar detalles estéticos e incluir un elemento de visualización dentro de la historia.

En este caso, el primer encargo que le hicimos a Google AI Studio para continuar con el trabajo fue modificar la estética visual y la interactividad de las tarjeta de identificación que se encuentran en la parte introductoria de la webstory. 

Inicialmente, estas eran cuadrados fijos dentro de la página que contenían la información entregada por nuestra investigación, pero quisimos que estos elementos tuvieran movimiento para hacer más atractiva la webstory. Le pedimos a AI Studio que las tarjetas se mostraran primero por el dorso, simulando pases VIP Backstage de conciertos, y que al darles click se dieran vuelta en 180° para mostrar el contenido de cada una. También le pedimos que se volvieran a voltear al dar un segundo click sobre ellas.

Después, utilizamos AI Studio para integrar visualmente las visualizaciones en Altair que elaboramos con Google Colab. Estas visualizaciones habían sido incluidas en el código de manera manual exitosamente, pero no contaban con los elementos estéticos que estaban presentes en el resto de la página. Por eso, le solicitamos a AI Studio que incluyera un contenedor para cada gráfico que tuviera sombra y borde, de forma que las visualizaciones quedaran acordes a la identidad visual de la webstory.

También utilizamos la herramienta de vibecoding para desarrollar una visualización del tipo carrusel, con apariencia de rollo fotográfico de 35mm, que incluyera fotogramas de las películas mencionadas en la segunda crónica de la webstory. Esto luego de que se presentaran dificultades para integrar el carrusel manualmente, ya que solo se podían visualizar los fotogramas sin las configuraciones de estilo definidas para este elemento.

Luego, le pedimos que nos ayudara a integrar las nuevas fotografías incluidas en la webstory con la estética e identidad visual de la página. Para esto, le solicitamos que creara contenedores con las sombras y bordes que se usaron en los otros elementos. Además, en la imagen de Damon Albarn que está al final de la primera crónica, le pedimos que integrara una animación de confeti y discos de vinilo que se desplegara al hacer scroll en esa parte de la historia.

Por otra parte, le pedimos que arreglara los botones de la barra de navegación superior de la página. El último botón, que da acceso directo a la tercera crónica, no funcionaba y se mostraba en un color diferente al de los demás. Para arreglarlo, le solicitamos que le entregara función al botón y cambiara el color al blanco presente en el resto de botones.

Finalmente, utilizamos AI Studio para agregar elementos visuales accesorios dentro de la página web. Por un lado, le pedimos que nos ayudara a integrar el GIF de Damon Albarn que está al final del cierre de la página dentro de un diseño que asemeja una televisión antigüa, siguiendo la estética visual de la webstory. Por otro, le pedimos que en la sección de la votación, al final de la página, agregara una animación cada vez que alguien seleccionara un botón para votar; de esta manera hicimos posible que apareciera una imagen de cada bando al votar por uno de los protagonistas.

# Cambios realizados por el equipo sobre el código generado o sugerido.

Los cambios manuales que se realizaron en el código generado por AI Studio fueron para incluir los textos actualizados de las crónica en el archivo HTML y las visualizaciones Altair en los archivos HTML, CSS y JavaScript.

A diferencia de la entrega anterior, esta vez la herramienta de vibecoding respondió bien a las instrucciones que le fuimos entregando, y procuramos hacer los cambios correspondientes directamente en la plataforma de AI Studio. Mediante la entrega de prompts claros, explicativos y actualizados, la herramienta fue capaz de cumplir con todas nuestras solicitudes sin que fuera necesario hacer grandes modificaciones en el código una vez estuvo lista la página.

# Problemas encontrados y soluciones aplicadas.

El principal problema al que nos enfrentamos durante esta entrega fue al momento de integrar las visualizaciones en Altair de manera manual. En un momento, cuando estábamos agregando los códigos correspondientes en los distintos archivos, la página desconfiguró y no dejaba ir más allá del ticket VIP de la portada.

Para solucionar este problema, revisamos línea por línea dentro de los tres archivos de código HTML, CSS y JavaScript hasta dar con el error. Una vez restituimos la línea de código que faltaba, la página volvió a funcionar con normalidad y no nos volvió a dar problemas.

# Pruebas realizadas para verificar el contenido, el diseño, la interacción y la lectura en distintos tamaños de pantalla.

Para verificar que la página se pudiera visualizar en distintos tamaños de pantalla, utilizamos la función integrada de AI Studio que permite visualizar la página en pantalla de computador, teléfono y tablet, comprobando que no habían mayores problemas en ninguna de ellas.

También abrimos la página en distintos motores de búsqueda para asegurarnos de que se pudiera ejecutar en distintos entornos, comprobando que aquí tampoco teníamos mayores problemas.
