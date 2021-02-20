# Webcomponent Slider

Webcomponent configurable para cargar sliders en las webs de:

* DumaSoft
  
* BookRiders

* Yahoraque

* HISPT
  
* DeltaGel

**Modo de uso:**

Cuando instalemos este webcomponent en nuestro proyecto debemos añadir la siguiente etiqueta a nuestro código html

```
<dumasoft-slider content="" timer="10"></dumasoft-slider>
```

El atributo **timer** le indica al slider cada cuantos segundos cambia de diapositiva.

El atributo **content** debe contener una estructura similar a la siguiente:

```
    [
        {
            "image": "https://dumasoft.io/sliders/slider1.jpg", 
            "title": "Slider 1", 
            "url": "https://dumasoft.io/contact"
        }, 
        {
            "image": "https://dumasoft.io/sliders/slider1.jpg", 
            "title": "Slider 2", 
            "url": "https://dumasoft.io/contact"
        }
    ]
```

El json será utilizado por el webcomponent para cargar los distintos items del slider.