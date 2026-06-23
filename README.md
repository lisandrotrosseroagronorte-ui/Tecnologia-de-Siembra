# Paquetes ISG — Agronorte

Configurador de tecnología John Deere Precision Ag para presupuestos y listas de materiales (BOM).

**Agronorte — John Deere Precision Ag**

---

## Cómo usar

1. Abrí `index.html` en cualquier navegador (no requiere servidor — funciona 100% local)
2. Elegí el tipo de maquinaria en la barra superior
3. Completá los pasos que aparecen en el panel izquierdo
4. El listado de códigos y precios se genera automáticamente
5. Usá **Copiar** para pegar en un presupuesto, o **Exportar CSV** para Excel

---

## Maquinaria disponible

| Maquinaria | Tecnologías |
|---|---|
| 🌱 **Sembradoras** | Monitoreo SeedStar, Row Command, Dosis Variable VRD |
| 🚜 **Tractores** | Kit AMS (PUKs, guiado ATU/ATC300, StarFire), familias 5E · 6E · 6J · 7J |
| 🌾 **Cosechadoras** | Kit ATI Ready para STS |
| 💧 **Pulverizadoras** | Rate Controller 3, control de secciones R4038/R4045 |

---

## Estructura de archivos

```
index.html   →  Interfaz y lógica del configurador
data.js      →  Todos los códigos, kits y precios (actualizar aquí)
README.md    →  Este archivo
```

---

## Cómo actualizar precios o códigos

Todo está en **`data.js`**, organizado por sección:

- `DATA.precios` → tabla de precios USD por código
- `DATA.tractores` → kits por modelo/variante de tractor
- `DATA.kitAMS` → variantes de PUK + display
- `DATA.cosechadoras` / `DATA.pulverizadoras` → kits específicos
- Secciones de sembradoras: `kitLanza`, `sensoresMonitoreo`, `sensoresRC`, `mandos`, etc.

### Ejemplo — cambiar precio de un código

```js
// En DATA.precios:
"9502PC": { costo: 3645.00, precio: 4500.00, iva: "21%" },
```

### Ejemplo — agregar un modelo de tractor

```js
// En DATA.tractores:
"8R_nuevo": {
  label: "8R — ATU300",
  repuestos: [
    { code: "BPF12136", desc: "Cable y tecla ATU300", qty: 1 },
    // ...
  ],
  iams: 12,
  guiado: "ATU300",
},
```

---

## Precios

- Todos los precios son en **USD + IVA 21%**
- La mano de obra AMS (`IAMS`) cotiza a **$70/hora** (configurable en `DATA.iams`)
- El CSV exportado incluye precios unitarios y totales por línea

---

## Notas técnicas

- Sin dependencias externas — HTML + JS puro
- Compatible con todos los navegadores modernos
- Funciona offline / desde red local
- Los archivos fuente originales (`Paquetes.drawio`, `repuestos_componentes.csv`, `diagrama_sembradoras.drawio`) se pueden mantener como referencia en el repositorio
