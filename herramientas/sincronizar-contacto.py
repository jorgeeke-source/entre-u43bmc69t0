#!/usr/bin/env python3
"""Aplica datos/contacto.json a index.html y genera llms.txt.

Los datos de contacto se definen UNA sola vez en datos/contacto.json.
Este script los escribe en la página (textos, enlaces, mapa y datos
estructurados) para que el HTML final sea estático y legible por buscadores.

Uso:  python3 herramientas/sincronizar-contacto.py
"""
import html
import json
import re
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).resolve().parent.parent
C = json.loads((RAIZ / "datos/contacto.json").read_text(encoding="utf-8"))

lat, lng = C["google_maps"]["lat"], C["google_maps"]["lng"]
TEXTOS = {
    "dir": C["direccion"]["texto"],
    "tel": C["telefono_oficina"]["texto"],
    "wa1": C["whatsapp_principal"]["texto"],
    "wa2": C["whatsapp_secundario"]["texto"],
    "correo": C["correo"],
}
ENLACES = {
    "tel": "tel:" + C["telefono_oficina"]["tel"],
    "wa1": "https://wa.me/" + C["whatsapp_principal"]["numero"],
    "wa2": "https://wa.me/" + C["whatsapp_secundario"]["numero"],
    "correo": "mailto:" + C["correo"],
    "maps": C["google_maps"]["ficha"],
    "ruta": f"https://www.google.com/maps/dir/?api=1&destination={lat}%2C{lng}",
    "mapa": f"https://maps.google.com/maps?q={lat},{lng}&z=17&hl=es&output=embed",
    "fb": C["redes"]["facebook"],
    "x": C["redes"]["x"],
    "ig": C["redes"]["instagram"],
}
NUMEROS = {"wa1": C["whatsapp_principal"]["numero"], "wa2": C["whatsapp_secundario"]["numero"]}


def esc(s):
    return html.escape(s, quote=True)


def aplicar(doc):
    # Texto de elementos marcados con data-c="clave"
    def texto(m):
        return m.group(1) + esc(TEXTOS[m.group(3)]) + m.group(4)
    doc = re.sub(r'(<(\w+)\b[^>]*\sdata-c="(\w+)"[^>]*>)(?:.*?)(</\2>)', texto, doc, flags=re.S)

    # href / src de etiquetas marcadas con data-c-href o data-c-src
    def etiqueta(m):
        tag = m.group(0)
        k = re.search(r'data-c-(href|src)="(\w+)"', tag)
        attr, clave = k.group(1), k.group(2)
        url = ENLACES[clave]
        t = re.search(r'data-wa-text="([^"]*)"', tag)
        if t and clave.startswith("wa"):
            url += "?text=" + quote(html.unescape(t.group(1)), safe="")
        url = esc(url)
        if re.search(rf'\s{attr}="[^"]*"', tag):
            return re.sub(rf'(\s{attr}=")[^"]*(")', lambda x: x.group(1) + url + x.group(2), tag, count=1)
        return tag.replace(f"data-c-{attr}=", f'{attr}="{url}" data-c-{attr}=', 1)
    doc = re.sub(r'<\w+\b[^>]*\sdata-c-(?:href|src)="\w+"[^>]*>', etiqueta, doc)

    # Número de WhatsApp para scripts (data-c-wa="wa1" -> data-wa="5076...")
    def wa(m):
        tag = m.group(0)
        n = NUMEROS[re.search(r'data-c-wa="(\w+)"', tag).group(1)]
        if 'data-wa="' in tag:
            return re.sub(r'data-wa="[^"]*"', f'data-wa="{n}"', tag)
        return tag.replace('data-c-wa=', f'data-wa="{n}" data-c-wa=', 1)
    doc = re.sub(r'<\w+\b[^>]*\sdata-c-wa="\w+"[^>]*>', wa, doc)
    return doc


def faq(doc):
    sec = re.search(r'<section[^>]*id="preguntas".*?</section>', doc, re.S)
    if not sec:
        return None
    items = []
    for q, a in re.findall(r"<summary>(.*?)</summary>\s*<p>(.*?)</p>", sec.group(0), re.S):
        limpio = lambda s: html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s))).strip()
        items.append({"@type": "Question", "name": limpio(q),
                      "acceptedAnswer": {"@type": "Answer", "text": limpio(a)}})
    return {"@type": "FAQPage", "@id": C["sitio"] + "#preguntas", "mainEntity": items} if items else None


def jsonld(doc):
    sitio = C["sitio"]
    org = {
        "@type": "Organization", "@id": sitio + "#organizacion", "name": C["nombre"], "url": sitio,
        "logo": sitio + "assets/img/logo-480.png", "email": C["correo"],
        "telephone": C["telefono_oficina"]["texto"],
        "sameAs": [C["redes"]["facebook"], C["redes"]["x"], C["redes"]["instagram"]],
    }
    negocio = {
        "@type": "ProfessionalService", "@id": sitio + "#negocio", "name": C["nombre"],
        "description": C["descripcion"], "url": sitio, "image": sitio + "og.jpg",
        "logo": sitio + "assets/img/logo-480.png", "parentOrganization": {"@id": sitio + "#organizacion"},
        "telephone": C["telefono_oficina"]["texto"], "email": C["correo"],
        "address": {"@type": "PostalAddress", "streetAddress": C["direccion"]["calle"],
                    "addressLocality": C["direccion"]["ciudad"], "addressCountry": C["direccion"]["pais"]},
        "geo": {"@type": "GeoCoordinates", "latitude": lat, "longitude": lng},
        "hasMap": C["google_maps"]["ficha"],
        "areaServed": {"@type": "City", "name": C["area_servicio"]},
        "sameAs": [C["redes"]["facebook"], C["redes"]["x"], C["redes"]["instagram"]],
        "contactPoint": [
            {"@type": "ContactPoint", "contactType": "customer service", "telephone": C["telefono_oficina"]["texto"],
             "email": C["correo"], "areaServed": "PA", "availableLanguage": "es"},
            {"@type": "ContactPoint", "contactType": "sales", "telephone": C["whatsapp_principal"]["texto"],
             "areaServed": "PA", "availableLanguage": "es"},
        ],
        "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Servicios",
                            "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s}}
                                                for s in C["servicios"]]},
    }
    grafo = [org, negocio]
    f = faq(doc)
    if f:
        grafo.append(f)
    datos = json.dumps({"@context": "https://schema.org", "@graph": grafo}, ensure_ascii=False, indent=1)
    bloque = f'<script type="application/ld+json" id="ld-negocio">\n{datos}\n</script>'
    return re.sub(r'<script type="application/ld\+json" id="ld-negocio">.*?</script>', lambda m: bloque, doc, flags=re.S)


def llms():
    servicios = "\n".join(f"- {s}" for s in C["servicios"])
    return f"""# {C['nombre']}

> {C['descripcion']}

{C['nombre']} administra propiedades horizontales (PH) en Ciudad de Panamá y presta servicios de Facility & Property Management: áreas administrativa, operativa, legal y contable, con informes para la Junta Directiva.

## Enlaces
- [Sitio web]({C['sitio']})
- [Servicios]({C['sitio']}#servicios)
- [Proyectos]({C['sitio']}#proyectos)
- [Cotizar por WhatsApp]({C['sitio']}#cotizar)
- [Contacto]({C['sitio']}#contacto)
- [Política de privacidad]({C['sitio']}privacidad.html)
- [Ficha en Google Maps]({C['google_maps']['ficha']})

## Contacto
- Dirección: {C['direccion']['texto']}
- Teléfono de oficina: {C['telefono_oficina']['texto']}
- WhatsApp: {C['whatsapp_principal']['texto']}
- WhatsApp (otra línea): {C['whatsapp_secundario']['texto']}
- Correo: {C['correo']}
- Google Maps: {C['google_maps']['ficha']}
- Sitio web: {C['sitio']}

## Servicios
{servicios}

## Área de servicio
- {C['area_servicio']}: {', '.join(C.get('zonas', []))}

## Redes
- Facebook: {C['redes']['facebook']}
- X: {C['redes']['x']}
- Instagram: {C['redes']['instagram']}
"""


if __name__ == "__main__":
    p = RAIZ / "index.html"
    doc = p.read_text(encoding="utf-8")
    nuevo = jsonld(aplicar(doc))
    p.write_text(nuevo, encoding="utf-8")
    (RAIZ / "llms.txt").write_text(llms(), encoding="utf-8")
    print("index.html y llms.txt actualizados con datos/contacto.json")
