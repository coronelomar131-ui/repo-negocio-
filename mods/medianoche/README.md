# medianoche

Un tema de noche para Claude Code, con la misma onda que la web [media-noche.vercel.app](https://media-noche.vercel.app).

- **Colores:** fondo negro de noche, texto color papel, y lavanda, rojo serigrafía y menta para los acentos y el código.
- **Fondo:** un cielo con puntitos que titilan despacio y una estrella de polvo que gira arriba a la derecha, lejos del texto.
- **Mensajes:** los tuyos van en una burbuja oscura redondeada; los títulos de las respuestas, en letra con serifa e itálica.
- **`/medianoche`:** abre un panel "La rola" con el link para escuchar *Algo Que Decirte* en la web.

## Dónde se ve

- **App de escritorio y app del celular:** el tema, el fondo y el estilo de los mensajes. En el celular el fondo puede quedarse quieto.
- **Terminal y editores:** no dibujan temas. Ahí solo funciona `/medianoche`.
- **El panel:** si una pantalla no lo coloca, `/medianoche` responde con el link de la web.
- **Sonido:** el mod no toca la canción. El panel manda a la web para escucharla.

## Instalarlo

Requiere Claude Code 2.1.332 o más nuevo. Desde una sesión de terminal:

```text
/plugin install medianoche --marketplace coronelomar131-ui/repo-negocio-
```

Para probarlo sin instalar, desde una copia del repositorio:

```bash
claude --plugin-dir ./mods/medianoche
```

## Comprobarlo

```bash
claude plugin validate mods/medianoche
claude plugin test mods/medianoche
```

Las pruebas revisan que el tema se ponga al empezar, que se registre `/medianoche`, que el panel tenga el link en celular, escritorio y terminal, y que el fondo se arme en el celular.

## Lo que no está verificado

Las pruebas no pintan nada. No se ha visto cómo queda el tema en una pantalla real, si el texto se lee bien sobre el fondo, ni en qué pantallas la app coloca el panel. En la primera prueba desde el celular, el panel no se colocó.

## Cambiar algo

Todo está en `hooks/register.tsx`: los colores (`makeColors`), el dibujo del fondo (`SCENE`), el estilo de los mensajes (`STYLE`) y el link (`WEB`). `hooks/make-colors.js` viene tal cual del kit de Claude Code; no se edita a mano.
