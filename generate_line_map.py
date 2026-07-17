from pathlib import Path
import re

path = Path('frontend/src/App.jsx')
lines = path.read_text(encoding='utf-8').splitlines()


def find_end(start_idx, tag):
    depth = 0
    for idx in range(start_idx, len(lines)):
        line = lines[idx]
        if re.search(rf'<{tag}\b', line):
            depth += 1
        if re.search(rf'</{tag}>', line):
            depth -= 1
            if depth == 0:
                return idx + 1
    return start_idx + 1


results = {}
results['títulos'] = [(i, i) for i, line in enumerate(lines, 1) if re.search(r'<h[1-3]\b', line)]
results['listas ordenadas'] = [(i, find_end(i - 1, 'ol')) for i, line in enumerate(lines, 1) if re.search(r'<ol\b', line)]
results['listas desordenadas'] = [(i, find_end(i - 1, 'ul')) for i, line in enumerate(lines, 1) if re.search(r'<ul\b', line)]
results['secciones'] = [(i, find_end(i - 1, 'section')) for i, line in enumerate(lines, 1) if re.search(r'<section\b', line)]
results['imágenes'] = [(i, i) for i, line in enumerate(lines, 1) if re.search(r'<img\b', line)]
results['iframes'] = [(i, find_end(i - 1, 'iframe')) for i, line in enumerate(lines, 1) if re.search(r'<iframe\b', line)]
results['tablas'] = [(i, find_end(i - 1, 'table')) for i, line in enumerate(lines, 1) if re.search(r'<table\b', line)]
results['formularios'] = [(i, find_end(i - 1, 'form')) for i, line in enumerate(lines, 1) if re.search(r'<form\b', line)]
results['hipervínculos'] = [(i, i) for i, line in enumerate(lines, 1) if re.search(r'<a\b', line)]
results['anclas'] = [(i, i) for i, line in enumerate(lines, 1) if 'href="#' in line]
results['videos'] = [(i, i) for i, line in enumerate(lines, 1) if 'youtube.com/embed' in line or 'youtube' in line.lower() or 'Video institucional' in line]
results['mapa interactivo'] = [(i, i) for i, line in enumerate(lines, 1) if 'google.com/maps' in line or 'output=embed' in line]

out = ['RANGOS DE LÍNEAS DEL CÓDIGO', 'Archivo: frontend/src/App.jsx', '']
for name, items in results.items():
    out.append(f'[{name}]')
    if items:
        for start, end in items:
            out.append(f'- Línea inicial: {start} | Línea final: {end}')
    else:
        out.append('- No se encontraron elementos')
    out.append('')

Path('lineas_componentes.txt').write_text('\n'.join(out), encoding='utf-8')
print('Archivo generado:', Path('lineas_componentes.txt').resolve())
